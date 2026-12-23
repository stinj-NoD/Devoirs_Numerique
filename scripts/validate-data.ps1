[CmdletBinding()]
param(
    [string]$DataDir = "data",
    [switch]$IncludeLegacy
)

$ErrorActionPreference = "Stop"

function Get-ProjectPath([string]$RelativePath) {
    return Join-Path -Path $PSScriptRoot -ChildPath ("..\" + $RelativePath)
}

function Get-RelativeDataPath([string]$BasePath, [string]$FullPath) {
    $resolvedBase = (Resolve-Path $BasePath).Path.TrimEnd('\') + '\'
    $resolvedFull = (Resolve-Path $FullPath).Path
    if (-not $resolvedFull.StartsWith($resolvedBase, [System.StringComparison]::OrdinalIgnoreCase)) {
        throw "Path is outside of data directory: $resolvedFull"
    }
    return $resolvedFull.Substring($resolvedBase.Length).Replace('\', '/')
}

function Is-PlainObject($value) {
    return $null -ne $value -and $value -isnot [System.Collections.IList] -and $value.PSObject -and $value.PSObject.Properties
}

function Is-NonEmptyString($value) {
    return $value -is [string] -and $value.Trim().Length -gt 0
}

function Is-SafeLessonText($value) {
    return (Is-NonEmptyString $value) -and ($value -notmatch '<\/?[a-zA-Z!][^>]*>')
}

function Is-PositiveInteger($value) {
    try {
        $number = [int]$value
        return $number -gt 0
    } catch {
        return $false
    }
}

function Is-DataFilePath([string]$value) {
    if (-not (Is-NonEmptyString $value)) { return $false }
    return ($value.Trim().Replace('\', '/')) -match '^\.?\/?data\/.+\.json$'
}

function Is-MapFilePath([string]$value) {
    if (-not (Is-NonEmptyString $value)) { return $false }
    return ($value.Trim().Replace('\', '/')) -match '^\.?\/?data\/.+\.svg$'
}

function Add-Issue($message) {
    [void]$script:Issues.Add($message)
}

function Validate-IndexData($path, $data) {
    if (-not (Is-PlainObject $data) -or -not ($data.grades -is [System.Collections.IList]) -or $data.grades.Count -eq 0) {
        Add-Issue("${path}: grades[] absent ou vide")
        return
    }

    $gradeIds = @{}
    foreach ($grade in $data.grades) {
        if (-not (Is-PlainObject $grade)) {
            Add-Issue("${path}: une classe n'est pas un objet")
            continue
        }
        if (-not (Is-NonEmptyString $grade.id) -or -not (Is-NonEmptyString $grade.title) -or -not (Is-DataFilePath $grade.dataFile)) {
            Add-Issue("${path}: classe incomplète ($($grade.id))")
            continue
        }
        if ($gradeIds.ContainsKey($grade.id)) {
            Add-Issue("${path}: id de classe dupliqué ($($grade.id))")
        } else {
            $gradeIds[$grade.id] = $true
        }

        $target = Join-Path $script:ResolvedDataDir ([IO.Path]::GetFileName($grade.dataFile))
        if (-not (Test-Path $target)) {
            Add-Issue("${path}: dataFile introuvable ($($grade.dataFile))")
        }
    }
}

function Validate-Exercise($path, $themeId, $exercise) {
    $knownEngines = @(
        'choice-engine',
        'clock',
        'conjugation',
        'conversion',
        'counting',
        'math-input',
        'audio-spelling',
        'board-interactive',
        'reading',
        'timeline',
        'matching',
        'word-order',
        'cloze-fill-in'
    )

    if (-not (Is-PlainObject $exercise)) {
        Add-Issue("${path}: exercice invalide dans $themeId")
        return
    }
    if (-not (Is-NonEmptyString $exercise.id) -or -not (Is-SafeLessonText $exercise.title)) {
        Add-Issue("${path}: exercice incomplet ou titre non sur dans $themeId")
        return
    }
    if ($null -ne $exercise.subtitle -and -not (Is-SafeLessonText $exercise.subtitle)) {
        Add-Issue("${path}: subtitle non sur pour $($exercise.id)")
    }
    if (-not (Is-NonEmptyString $exercise.engine) -or $exercise.engine -notin $knownEngines) {
        Add-Issue("${path}: engine invalide pour $($exercise.id) ($($exercise.engine))")
    }
    if (-not (Is-PlainObject $exercise.params)) {
        Add-Issue("${path}: params invalides pour $($exercise.id)")
        return
    }
    if (-not (Is-PositiveInteger $exercise.params.questions)) {
        Add-Issue("${path}: questions invalide pour $($exercise.id)")
    }
    if ($exercise.params.dataFile -and -not (Is-DataFilePath $exercise.params.dataFile)) {
        Add-Issue("${path}: dataFile invalide pour $($exercise.id)")
    }
    if ($null -ne $exercise.timeLimitSeconds) {
        $timeLimitVal = 0
        $timeLimitOk = [int]::TryParse([string]$exercise.timeLimitSeconds, [ref]$timeLimitVal)
        if (-not $timeLimitOk -or $timeLimitVal -lt 5 -or $timeLimitVal -gt 600) {
            Add-Issue("${path}: timeLimitSeconds invalide pour $($exercise.id)")
        }
    }
    if ($exercise.params.choices -and ((-not ($exercise.params.choices -is [System.Collections.IList])) -or $exercise.params.choices.Count -lt 2)) {
        Add-Issue("${path}: choices invalide pour $($exercise.id)")
    }
    if ($exercise.params.options -and ((-not ($exercise.params.options -is [System.Collections.IList])) -or $exercise.params.options.Count -lt 2)) {
        Add-Issue("${path}: options invalide pour $($exercise.id)")
    }
    if ($exercise.params.type -eq 'factual-qcm' -and -not (Is-NonEmptyString $exercise.params.category)) {
        Add-Issue("${path}: category manquante pour $($exercise.id)")
    }
    if ($exercise.params.type -eq 'data-table-read') {
        if ($null -ne $exercise.params.maxRows) {
            $maxRowsVal = 0
            $maxRowsOk = [int]::TryParse([string]$exercise.params.maxRows, [ref]$maxRowsVal)
            if (-not $maxRowsOk -or $maxRowsVal -lt 3) {
                Add-Issue("${path}: maxRows invalide pour $($exercise.id)")
            }
        }
        if ($null -ne $exercise.params.maxCols) {
            $maxColsVal = 0
            $maxColsOk = [int]::TryParse([string]$exercise.params.maxCols, [ref]$maxColsVal)
            if (-not $maxColsOk -or $maxColsVal -lt 2) {
                Add-Issue("${path}: maxCols invalide pour $($exercise.id)")
            }
        }
        if ($null -ne $exercise.params.maxValue) {
            $maxValueVal = 0
            $maxValueOk = [int]::TryParse([string]$exercise.params.maxValue, [ref]$maxValueVal)
            if (-not $maxValueOk -or $maxValueVal -lt 1) {
                Add-Issue("${path}: maxValue invalide pour $($exercise.id)")
            }
        }
    }
    if ($exercise.params.type -eq 'pie-chart-read') {
        if ($null -ne $exercise.params.partSets -and (-not ($exercise.params.partSets -is [System.Collections.IList]) -or $exercise.params.partSets.Count -eq 0)) {
            Add-Issue("${path}: partSets invalide pour $($exercise.id)")
        }
    }
    if ($exercise.params.type -eq 'average-compute') {
        if ($null -ne $exercise.params.length) {
            $lengthVal = 0
            $lengthOk = [int]::TryParse([string]$exercise.params.length, [ref]$lengthVal)
            if (-not $lengthOk -or $lengthVal -lt 3) {
                Add-Issue("${path}: length invalide pour $($exercise.id)")
            }
        }
        if ($null -ne $exercise.params.maxValue) {
            $maxValueVal2 = 0
            $maxValueOk2 = [int]::TryParse([string]$exercise.params.maxValue, [ref]$maxValueVal2)
            if (-not $maxValueOk2 -or $maxValueVal2 -lt 1) {
                Add-Issue("${path}: maxValue invalide pour $($exercise.id)")
            }
        }
    }
    if ($exercise.params.type -eq 'fraction-operation') {
        if ($null -ne $exercise.params.operator -and $exercise.params.operator -notin @('add', 'sub')) {
            Add-Issue("${path}: operator invalide pour $($exercise.id)")
        }
        if ($null -ne $exercise.params.level) {
            $fracLevelVal = 0
            $fracLevelOk = [int]::TryParse([string]$exercise.params.level, [ref]$fracLevelVal)
            if (-not $fracLevelOk -or $fracLevelVal -lt 1 -or $fracLevelVal -gt 3) {
                Add-Issue("${path}: level invalide pour $($exercise.id)")
            }
        }
        if ($null -ne $exercise.params.maxDenom) {
            $fracMaxDenomVal = 0
            $fracMaxDenomOk = [int]::TryParse([string]$exercise.params.maxDenom, [ref]$fracMaxDenomVal)
            if (-not $fracMaxDenomOk -or $fracMaxDenomVal -lt 2) {
                Add-Issue("${path}: maxDenom invalide pour $($exercise.id)")
            }
        }
    }
    if ($exercise.params.type -eq 'operation-posed') {
        if ($null -ne $exercise.params.operator -and $exercise.params.operator -notin @('add', 'sub', 'mult')) {
            Add-Issue("${path}: operator invalide pour $($exercise.id)")
        }
        if ($null -ne $exercise.params.level) {
            $opPosedLevelVal = 0
            $opPosedLevelOk = [int]::TryParse([string]$exercise.params.level, [ref]$opPosedLevelVal)
            if (-not $opPosedLevelOk -or $opPosedLevelVal -lt 1 -or $opPosedLevelVal -gt 5) {
                Add-Issue("${path}: level invalide pour $($exercise.id)")
            }
        }
        if ($null -ne $exercise.params.maxResult) {
            $opPosedMaxResultVal = 0
            $opPosedMaxResultOk = [int]::TryParse([string]$exercise.params.maxResult, [ref]$opPosedMaxResultVal)
            if (-not $opPosedMaxResultOk -or $opPosedMaxResultVal -lt 20 -or $opPosedMaxResultVal -gt 20000) {
                Add-Issue("${path}: maxResult invalide pour $($exercise.id)")
            }
        }
        if ($null -ne $exercise.params.decimals) {
            $opPosedDecimalsVal = 0
            $opPosedDecimalsOk = [int]::TryParse([string]$exercise.params.decimals, [ref]$opPosedDecimalsVal)
            if (-not $opPosedDecimalsOk -or $opPosedDecimalsVal -lt 0 -or $opPosedDecimalsVal -gt 2) {
                Add-Issue("${path}: decimals invalide pour $($exercise.id)")
            }
        }
        if ($null -ne $exercise.params.carry -and $exercise.params.carry -isnot [bool]) {
            Add-Issue("${path}: carry invalide pour $($exercise.id)")
        }
        if ($null -ne $exercise.params.mixed -and $exercise.params.mixed -isnot [bool]) {
            Add-Issue("${path}: mixed invalide pour $($exercise.id)")
        }
        if ($null -ne $exercise.params.showCarries -and $exercise.params.showCarries -isnot [bool]) {
            Add-Issue("${path}: showCarries invalide pour $($exercise.id)")
        }
    }
    if ($exercise.params.type -eq 'division-posed') {
        # divisors : liste d'entiers 2-99 ; dividend : [min, max] entiers croissants (10 a 99999).
        if ($null -ne $exercise.params.divisors) {
            $dpDivsOk = ($exercise.params.divisors -is [System.Collections.IList]) -and $exercise.params.divisors.Count -ge 1
            if ($dpDivsOk) {
                foreach ($rawDpDiv in $exercise.params.divisors) {
                    $dpDivVal = 0
                    if (-not [int]::TryParse([string]$rawDpDiv, [ref]$dpDivVal) -or $dpDivVal -lt 2 -or $dpDivVal -gt 99) { $dpDivsOk = $false; break }
                }
            }
            if (-not $dpDivsOk) { Add-Issue("${path}: divisors invalide pour $($exercise.id)") }
        }
        if ($null -ne $exercise.params.dividend) {
            $dpDividendOk = ($exercise.params.dividend -is [System.Collections.IList]) -and $exercise.params.dividend.Count -eq 2
            if ($dpDividendOk) {
                $dp0 = 0; $dp1 = 0
                $dpDividendOk = [int]::TryParse([string]$exercise.params.dividend[0], [ref]$dp0) -and [int]::TryParse([string]$exercise.params.dividend[1], [ref]$dp1) `
                    -and $dp0 -ge 10 -and $dp1 -le 99999 -and $dp1 -ge $dp0
            }
            if (-not $dpDividendOk) { Add-Issue("${path}: dividend invalide pour $($exercise.id)") }
        }
    }
    if ($exercise.params.type -eq 'mult') {
        # mode : forme sous laquelle la table est demandee ; tables : tables tirees quand table vaut mix.
        if ($null -ne $exercise.params.mode -and $exercise.params.mode -notin @('produit', 'facteur', 'division', 'mixte')) {
            Add-Issue("${path}: mode invalide pour $($exercise.id)")
        }
        if ($null -ne $exercise.params.tables) {
            $multTablesOk = ($exercise.params.tables -is [System.Collections.IList]) -and $exercise.params.tables.Count -ge 1
            if ($multTablesOk) {
                foreach ($rawTable in $exercise.params.tables) {
                    $multTableVal = 0
                    if (-not [int]::TryParse([string]$rawTable, [ref]$multTableVal) -or $multTableVal -lt 2 -or $multTableVal -gt 12) { $multTablesOk = $false; break }
                }
            }
            if (-not $multTablesOk) { Add-Issue("${path}: tables invalide pour $($exercise.id)") }
        }
    }
    if ($exercise.params.type -eq 'complement' -and $null -ne $exercise.params.multipleOf) {
        $complementStepVal = 0
        if (-not [int]::TryParse([string]$exercise.params.multipleOf, [ref]$complementStepVal) -or $complementStepVal -lt 2 -or $complementStepVal -gt 50) {
            Add-Issue("${path}: multipleOf invalide pour $($exercise.id)")
        }
    }
    if ($exercise.params.type -eq 'decimal-place' -and $null -ne $exercise.params.decimals) {
        if ([string]$exercise.params.decimals -notin @('2', '3')) {
            Add-Issue("${path}: decimals invalide pour $($exercise.id)")
        }
    }
    if (($exercise.engine -eq 'clock' -or $exercise.params.type -eq 'clock') -and $null -ne $exercise.params.level) {
        $clockLevelVal = 0
        if (-not [int]::TryParse([string]$exercise.params.level, [ref]$clockLevelVal) -or $clockLevelVal -lt 1 -or $clockLevelVal -gt 4) {
            Add-Issue("${path}: level invalide pour $($exercise.id)")
        }
    }
    if ($exercise.params.type -eq 'homophone-duel' -and $null -ne $exercise.params.level) {
        if ($exercise.params.level -notin @('ce1', 'ce2', 'cm1', 'cm2')) {
            Add-Issue("${path}: level invalide pour $($exercise.id)")
        }
    }
    if ($exercise.params.type -eq 'division-simple' -or $exercise.params.type -eq 'division-reste') {
        # divisors : liste d'entiers 2-99 ; quotient : [min, max] entiers croissants ; ask (division-reste) : quotient | reste.
        if ($null -ne $exercise.params.divisors) {
            $divsOk = ($exercise.params.divisors -is [System.Collections.IList]) -and $exercise.params.divisors.Count -ge 1
            if ($divsOk) {
                foreach ($rawDiv in $exercise.params.divisors) {
                    $divVal = 0
                    if (-not [int]::TryParse([string]$rawDiv, [ref]$divVal) -or $divVal -lt 2 -or $divVal -gt 99) { $divsOk = $false; break }
                }
            }
            if (-not $divsOk) { Add-Issue("${path}: divisors invalide pour $($exercise.id)") }
        }
        if ($null -ne $exercise.params.quotient) {
            $qtOk = ($exercise.params.quotient -is [System.Collections.IList]) -and $exercise.params.quotient.Count -eq 2
            if ($qtOk) {
                $q0 = 0; $q1 = 0
                $qtOk = [int]::TryParse([string]$exercise.params.quotient[0], [ref]$q0) -and [int]::TryParse([string]$exercise.params.quotient[1], [ref]$q1) `
                    -and $q0 -ge 1 -and $q1 -ge $q0
            }
            if (-not $qtOk) { Add-Issue("${path}: quotient invalide pour $($exercise.id)") }
        }
        if ($null -ne $exercise.params.ask) {
            if ($exercise.params.type -ne 'division-reste' -or $exercise.params.ask -notin @('quotient', 'reste')) {
                Add-Issue("${path}: ask invalide pour $($exercise.id)")
            }
        }
    }
    if ($exercise.params.type -eq 'pourcentage' -and $null -ne $exercise.params.minMultiple) {
        $minMultVal = 0
        if (-not [int]::TryParse([string]$exercise.params.minMultiple, [ref]$minMultVal) -or $minMultVal -lt 1 -or $minMultVal -gt 50) {
            Add-Issue("${path}: minMultiple invalide pour $($exercise.id)")
        }
    }
    if ($exercise.params.type -eq 'compare-decimals') {
        if ($null -ne $exercise.params.wholeParts -and $exercise.params.wholeParts -notin @('same', 'mix')) {
            Add-Issue("${path}: wholeParts invalide pour $($exercise.id)")
        }
        if ($null -ne $exercise.params.distinctWriting -and $exercise.params.distinctWriting -isnot [bool]) {
            Add-Issue("${path}: distinctWriting invalide pour $($exercise.id)")
        }
    }
    if ($exercise.params.type -eq 'calc-mental') {
        # Convention propre a ce type : operateurs symboliques (x / + -),
        # la ou operation-posed attend add/sub/mult. Absent = multiplication.
        if ($null -ne $exercise.params.operator -and $exercise.params.operator -notin @('x', '/', '+', '-')) {
            Add-Issue("${path}: operator invalide pour $($exercise.id)")
        }
        if ($null -ne $exercise.params.range) {
            $calcRange = $exercise.params.range
            $rangeOk = ($calcRange -is [System.Collections.IList]) -and $calcRange.Count -eq 2
            if ($rangeOk) {
                $r0 = 0; $r1 = 0
                $rangeOk = [int]::TryParse([string]$calcRange[0], [ref]$r0) -and [int]::TryParse([string]$calcRange[1], [ref]$r1) `
                    -and $r0 -ge 0 -and $r1 -ge $r0
            }
            if (-not $rangeOk) {
                Add-Issue("${path}: range invalide pour $($exercise.id)")
            }
        }
        if ($null -ne $exercise.params.operands) {
            $calcOperands = $exercise.params.operands
            $operandsOk = ($calcOperands -is [System.Collections.IList]) -and $calcOperands.Count -ge 1
            if ($operandsOk) {
                foreach ($rawOperand in $calcOperands) {
                    $operandVal = 0
                    if (-not [int]::TryParse([string]$rawOperand, [ref]$operandVal) -or $operandVal -le 0) {
                        $operandsOk = $false
                        break
                    }
                }
            }
            if (-not $operandsOk) {
                Add-Issue("${path}: operands invalide pour $($exercise.id)")
            }
        }
        if ($null -ne $exercise.params.decimal) {
            # decimal : booleen, reserve a la division (quotient decimal exact)
            if ($exercise.params.decimal -isnot [bool] -or ($exercise.params.decimal -and $exercise.params.operator -ne '/')) {
                Add-Issue("${path}: decimal invalide pour $($exercise.id)")
            }
        }
    }
    if ($exercise.params.type -eq 'place-value') {
        # 10 = nombre de rangs nommes par le moteur (unites -> milliards).
        if ($null -ne $exercise.params.digitCount) {
            $placeDigitsVal = 0
            $placeDigitsOk = [int]::TryParse([string]$exercise.params.digitCount, [ref]$placeDigitsVal)
            if (-not $placeDigitsOk -or $placeDigitsVal -lt 2 -or $placeDigitsVal -gt 10) {
                Add-Issue("${path}: digitCount invalide pour $($exercise.id)")
            }
        }
        if ($null -ne $exercise.params.ask -and $exercise.params.ask -notin @('digit', 'value')) {
            Add-Issue("${path}: ask invalide pour $($exercise.id)")
        }
    }
    if ($exercise.engine -eq 'matching' -and -not (Is-NonEmptyString $exercise.params.category)) {
        Add-Issue("${path}: category manquante pour matching ($($exercise.id))")
    }
    if ($exercise.engine -eq 'word-order' -and -not (Is-NonEmptyString $exercise.params.category)) {
        Add-Issue("${path}: category manquante pour word-order ($($exercise.id))")
    }
    if ($exercise.engine -eq 'cloze-fill-in' -and -not (Is-NonEmptyString $exercise.params.category)) {
        Add-Issue("${path}: category manquante pour cloze-fill-in ($($exercise.id))")
    }
    if ($exercise.engine -eq 'board-interactive') {
        $validBoardTypes = @('tap-features', 'shape-classify', 'point-on-grid', 'symmetry-complete', 'map-locate', 'memory-match', 'fraction-build', 'angle-classify', 'angle-measure', 'construction-report', 'number-line-place', 'number-line-frame')
        if (-not (Is-NonEmptyString $exercise.params.type) -or $exercise.params.type -notin $validBoardTypes) {
            Add-Issue("${path}: type board-interactive invalide pour $($exercise.id)")
        }
        if ($exercise.params.type -ne 'fraction-build' -and -not (Is-NonEmptyString $exercise.params.category)) {
            Add-Issue("${path}: category manquante pour board-interactive ($($exercise.id))")
        }
        if ($exercise.params.type -eq 'fraction-build') {
            if ($null -ne $exercise.params.minDenom) {
                $minDenomVal = 0
                $minDenomOk = [int]::TryParse([string]$exercise.params.minDenom, [ref]$minDenomVal)
                if (-not $minDenomOk -or $minDenomVal -lt 2) {
                    Add-Issue("${path}: minDenom invalide pour fraction-build ($($exercise.id))")
                }
            }
            if ($null -ne $exercise.params.maxDenom) {
                $boardMaxDenomVal = 0
                $boardMaxDenomOk = [int]::TryParse([string]$exercise.params.maxDenom, [ref]$boardMaxDenomVal)
                if (-not $boardMaxDenomOk -or $boardMaxDenomVal -lt 2) {
                    Add-Issue("${path}: maxDenom invalide pour fraction-build ($($exercise.id))")
                }
            }
            if ($null -ne $exercise.params.hideCount -and $exercise.params.hideCount -isnot [bool]) {
                Add-Issue("${path}: hideCount invalide pour fraction-build ($($exercise.id))")
            }
        }
        if ($exercise.params.type -eq 'map-locate') {
            if (-not (Is-MapFilePath $exercise.params.mapFile)) {
                Add-Issue("${path}: mapFile manquant ou invalide pour map-locate ($($exercise.id))")
            }
            if (-not (Is-NonEmptyString $exercise.params.mapId)) {
                Add-Issue("${path}: mapId manquant pour map-locate ($($exercise.id))")
            }
        }
    }
    if ($exercise.engine -eq 'timeline') {
        if (-not (Is-NonEmptyString $exercise.params.grade)) {
            Add-Issue("${path}: grade manquant pour $($exercise.id)")
        }
        if (-not (Is-NonEmptyString $exercise.params.mode) -or $exercise.params.mode -notin @('order', 'place')) {
            Add-Issue("${path}: mode timeline invalide pour $($exercise.id)")
        }
        if (-not (Is-NonEmptyString $exercise.params.timelineId)) {
            Add-Issue("${path}: timelineId manquant pour $($exercise.id)")
        }
    }
    if ($exercise.engine -eq 'conversion') {
        $validConversionSubtypes = @('roman', 'time', 'metric', 'metric-area')
        if (-not (Is-NonEmptyString $exercise.params.subtype) -or $exercise.params.subtype -notin $validConversionSubtypes) {
            Add-Issue("${path}: subtype conversion invalide pour $($exercise.id)")
        }
        if ($exercise.params.subtype -eq 'time' -and $null -ne $exercise.params.modes) {
            $validTimeModes = @('h_to_min', 'min_to_sec', 'hmin_to_min', 'minsec_to_sec')
            $modesValue = $exercise.params.modes
            $modesArray = if ($modesValue -is [System.Collections.IList]) { $modesValue } else { @($modesValue) }
            $invalidModes = @($modesArray | Where-Object { -not (Is-NonEmptyString $_) -or $_ -notin $validTimeModes })
            if ($modesArray.Count -eq 0 -or $invalidModes.Count -gt 0) {
                Add-Issue("${path}: modes conversion/time invalide pour $($exercise.id)")
            }
        }
        if ($exercise.params.subtype -eq 'metric-area' -and $null -ne $exercise.params.range) {
            $r = $exercise.params.range
            $rangeOk = ($r -is [System.Collections.IList]) -and $r.Count -eq 2
            if ($rangeOk) {
                $r0 = 0; $r1 = 0
                $rangeOk = [int]::TryParse([string]$r[0], [ref]$r0) -and [int]::TryParse([string]$r[1], [ref]$r1) `
                    -and $r0 -ge 0 -and $r1 -le 3 -and $r0 -le $r1
            }
            if (-not $rangeOk) {
                Add-Issue("${path}: range invalide pour metric-area ($($exercise.id))")
            }
        }
        if ($exercise.params.subtype -eq 'metric' -and $null -ne $exercise.params.decimals) {
            if ([string]$exercise.params.decimals -notin @('0', '1', '2')) {
                Add-Issue("${path}: decimals invalide pour metric ($($exercise.id))")
            }
        }
        if ($exercise.params.subtype -eq 'metric' -and $null -ne $exercise.params.units) {
            $metricUnits = @{
                'longueur' = @('km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm')
                'masse'    = @('kg', 'hg', 'dag', 'g', 'dg', 'cg', 'mg')
                'capacite' = @('kL', 'hL', 'daL', 'L', 'dL', 'cL', 'mL')
            }
            $unitTypeKey = if ($exercise.params.unitType) { [string]$exercise.params.unitType } else { 'longueur' }
            $unitsOk = $metricUnits.ContainsKey($unitTypeKey) -and ($exercise.params.units -is [System.Collections.IList]) -and $exercise.params.units.Count -ge 2
            if ($unitsOk) {
                foreach ($u in $exercise.params.units) {
                    # -ccontains : sensible à la casse (« L » et « l » ne sont pas la même unité)
                    if (-not ($metricUnits[$unitTypeKey] -ccontains [string]$u)) { $unitsOk = $false }
                }
            }
            if (-not $unitsOk) {
                Add-Issue("${path}: units invalide pour metric (au moins 2 unités du unitType demandé) ($($exercise.id))")
            }
        }
    }
    if ($exercise.engine -eq 'audio-spelling' -and $null -ne $exercise.params.lang -and $exercise.params.lang -cnotin @('fr', 'en')) {
        Add-Issue("${path}: lang invalide pour audio-spelling ($($exercise.id))")
    }
    if ($exercise.engine -eq 'audio-spelling' -and $null -ne $exercise.params.unit) {
        # unit : ce que la dictee fait ecrire (mot ou syllabe) ; une phrase est reconnue a ses espaces.
        if ($exercise.params.unit -notin @('mot', 'syllabe')) {
            Add-Issue("${path}: unit invalide pour audio-spelling ($($exercise.id))")
        }
    }
    if ($exercise.engine -eq 'conjugation' -and $null -ne $exercise.params.persons) {
        $validPersons = @('Je', 'Tu', 'Il', 'Elle', 'On', 'Nous', 'Vous', 'Ils', 'Elles')
        $personsOk = ($exercise.params.persons -is [System.Collections.IList]) -and $exercise.params.persons.Count -ge 1
        if ($personsOk) {
            foreach ($pr in $exercise.params.persons) {
                # -ccontains : sensible à la casse (« Je » et « je » ne sont pas la même valeur déclarée)
                if (-not ($validPersons -ccontains [string]$pr)) { $personsOk = $false }
            }
        }
        if (-not $personsOk) {
            Add-Issue("${path}: persons invalide pour conjugation (liste non vide parmi Je, Tu, Il, Elle, On, Nous, Vous, Ils, Elles) ($($exercise.id))")
        }
    }

    if ($exercise.params.dataFile) {
        $script:ExerciseRefs += [pscustomobject]@{
            GradeFile = $path
            ThemeId = $themeId
            ExerciseId = $exercise.id
            Engine = $exercise.engine
            Type = $exercise.params.type
            Grade = $exercise.params.grade
            Mode = $exercise.params.mode
            TimelineId = $exercise.params.timelineId
            Category = $exercise.params.category
            DataFile = $exercise.params.dataFile.Replace('\', '/').TrimStart('./')
        }
    }
}

function Validate-LessonBlock($path, $subthemeId, $lessonId, $block) {
    if (-not (Is-PlainObject $block) -or -not (Is-NonEmptyString $block.type)) {
        Add-Issue("${path}: bloc de leçon invalide dans ${subthemeId}/${lessonId}")
        return
    }

    $type = $block.type.Trim()

    if ($type -eq 'paragraph') {
        if (-not (Is-SafeLessonText $block.text)) {
            Add-Issue("${path}: bloc paragraph sans texte ou texte invalide dans ${subthemeId}/${lessonId}")
        }
        return
    }

    if ($type -in @('example', 'tip')) {
        if (-not (Is-SafeLessonText $block.content)) {
            Add-Issue("${path}: bloc ${type} sans contenu ou contenu invalide dans ${subthemeId}/${lessonId}")
        }
        return
    }

    if ($type -eq 'bullets') {
        $valid = ($block.items -is [System.Collections.IList]) -and $block.items.Count -gt 0
        if ($valid) {
            foreach ($item in $block.items) {
                if (-not (Is-SafeLessonText $item)) {
                    $valid = $false
                    break
                }
            }
        }
        if (-not $valid) {
            Add-Issue("${path}: bloc bullets invalide dans ${subthemeId}/${lessonId}")
        }
        return
    }

    if ($type -eq 'listen') {
        $valid = ($block.items -is [System.Collections.IList]) -and $block.items.Count -gt 0
        if ($null -ne $block.lang -and $block.lang -cnotin @('fr', 'en')) { $valid = $false }
        if ($valid) {
            foreach ($item in $block.items) {
                if (-not (Is-PlainObject $item) -or -not (Is-SafeLessonText $item.text) -or -not (Is-SafeLessonText $item.meaning) -or ($null -ne $item.icon -and -not (Is-SafeLessonText $item.icon))) {
                    $valid = $false
                    break
                }
            }
        }
        if (-not $valid) {
            Add-Issue("${path}: bloc listen invalide dans ${subthemeId}/${lessonId} (text et meaning attendus, lang fr ou en)")
        }
        return
    }

    if ($type -eq 'mini-table') {
        $hasHeaders = ($block.headers -is [System.Collections.IList]) -and $block.headers.Count -ge 2
        $hasRows = ($block.rows -is [System.Collections.IList]) -and $block.rows.Count -gt 0
        if ($hasHeaders) {
            foreach ($header in $block.headers) {
                if (-not (Is-SafeLessonText $header)) {
                    $hasHeaders = $false
                    break
                }
            }
        }
        if ($hasRows) {
            foreach ($row in $block.rows) {
                if (-not ($row -is [System.Collections.IList]) -or $row.Count -ne $block.headers.Count) {
                    $hasRows = $false
                    break
                }
                foreach ($cell in $row) {
                    if (-not (Is-SafeLessonText $cell)) {
                        $hasRows = $false
                        break
                    }
                }
                if (-not $hasRows) { break }
            }
        }
        if (-not $hasHeaders -or -not $hasRows) {
            Add-Issue("${path}: bloc mini-table invalide dans ${subthemeId}/${lessonId}")
        }
        return
    }

    # Quiz d'ancrage de fin de leçon (miroir de Validators.validateLessonBlock,
    # branche 'check' dans js/validators.js). Bloc optionnel.
    if ($type -eq 'check') {
        if (-not (Is-SafeLessonText $block.question)) {
            Add-Issue("${path}: bloc check sans question ou question invalide dans ${subthemeId}/${lessonId}")
            return
        }
        $hasChoices = ($block.choices -is [System.Collections.IList]) -and $block.choices.Count -ge 2 -and $block.choices.Count -le 4
        if ($hasChoices) {
            foreach ($choice in $block.choices) {
                if (-not (Is-SafeLessonText $choice)) {
                    $hasChoices = $false
                    break
                }
            }
        }
        if (-not $hasChoices) {
            Add-Issue("${path}: bloc check : choices doit contenir 2 à 4 propositions valides dans ${subthemeId}/${lessonId}")
            return
        }
        if (-not (Is-SafeLessonText $block.answer)) {
            Add-Issue("${path}: bloc check sans answer ou answer invalide dans ${subthemeId}/${lessonId}")
            return
        }
        # -cnotcontains / comparaison ordinale : au runtime, ui.js compare avec
        # === (value === block.answer). Un contrôle insensible à la casse ici
        # laisserait passer answer:'6 BILLES' / choices:['6 billes'] : aucun
        # choix ne serait jamais correct, le CTA resterait verrouillé à vie et
        # la leçon deviendrait une impasse que rien ne signale.
        if ($block.choices -cnotcontains $block.answer) {
            Add-Issue("${path}: bloc check : answer doit figurer dans choices à l'identique (casse comprise) dans ${subthemeId}/${lessonId}")
            return
        }
        $uniqueChoices = @($block.choices | Sort-Object -Unique -CaseSensitive)
        if ($uniqueChoices.Count -ne $block.choices.Count) {
            Add-Issue("${path}: bloc check : choices contient des doublons dans ${subthemeId}/${lessonId}")
            return
        }
        if ($null -ne $block.explanation -and -not (Is-SafeLessonText $block.explanation)) {
            Add-Issue("${path}: bloc check : explanation non sûre dans ${subthemeId}/${lessonId}")
        }
        return
    }

    Add-Issue("${path}: type de bloc de leçon inconnu (${type}) dans ${subthemeId}/${lessonId}")
}

function Validate-Lesson($path, $subthemeId, $lesson) {
    if (-not (Is-PlainObject $lesson)) {
        Add-Issue("${path}: leçon invalide dans ${subthemeId}")
        return
    }
    if (-not (Is-NonEmptyString $lesson.id) -or -not (Is-NonEmptyString $lesson.title) -or -not (Is-NonEmptyString $lesson.format)) {
        Add-Issue("${path}: leçon incomplète dans ${subthemeId} ($($lesson.id))")
        return
    }
    if (-not ($lesson.blocks -is [System.Collections.IList]) -or $lesson.blocks.Count -eq 0) {
        Add-Issue("${path}: blocks absents ou vides pour la leçon $($lesson.id)")
        return
    }

    foreach ($block in $lesson.blocks) {
        Validate-LessonBlock $path $subthemeId $lesson.id $block
    }
}

function Validate-GradeData($path, $data) {
    $hasSubjects = ($data.subjects -is [System.Collections.IList]) -and $data.subjects.Count -gt 0

    if (-not (Is-PlainObject $data) -or -not (Is-NonEmptyString $data.gradeId) -or -not $hasSubjects) {
        Add-Issue("${path}: gradeId/subjects manquants ou vides")
        return
    }

    $subjectIds = @{}
    $subthemeIds = @{}
    $exerciseIds = @{}

    foreach ($subject in $data.subjects) {
        if (-not (Is-PlainObject $subject)) {
            Add-Issue("${path}: matière invalide")
            continue
        }
        if (-not (Is-NonEmptyString $subject.id) -or -not (Is-SafeLessonText $subject.title) -or -not ($subject.subthemes -is [System.Collections.IList]) -or $subject.subthemes.Count -eq 0) {
            Add-Issue("${path}: matiere incomplete ou titre non sur ($($subject.id))")
            continue
        }
        if ($subjectIds.ContainsKey($subject.id)) {
            Add-Issue("${path}: id de matière dupliqué ($($subject.id))")
        } else {
            $subjectIds[$subject.id] = $true
        }

        foreach ($subtheme in $subject.subthemes) {
            if (-not (Is-PlainObject $subtheme)) {
                Add-Issue("${path}: sous-thème invalide dans $($subject.id)")
                continue
            }
            $hasExercises = ($subtheme.exercises -is [System.Collections.IList]) -and $subtheme.exercises.Count -gt 0
            $hasLessons = ($subtheme.lessons -is [System.Collections.IList]) -and $subtheme.lessons.Count -gt 0
            if (-not (Is-NonEmptyString $subtheme.id) -or -not (Is-SafeLessonText $subtheme.title) -or (-not $hasExercises -and -not $hasLessons)) {
                Add-Issue("${path}: sous-theme incomplet ou titre non sur ($($subtheme.id))")
                continue
            }
            if ($subthemeIds.ContainsKey($subtheme.id)) {
                Add-Issue("${path}: id de sous-theme duplique ($($subtheme.id))")
            } else {
                $subthemeIds[$subtheme.id] = $true
            }
            if ($hasLessons) {
                foreach ($lesson in $subtheme.lessons) {
                    Validate-Lesson $path $subtheme.id $lesson
                }
            }
            if ($hasExercises) {
                foreach ($exercise in $subtheme.exercises) {
                    if (Is-NonEmptyString $exercise.id) {
                        if ($exerciseIds.ContainsKey($exercise.id)) {
                            Add-Issue("${path}: id d'exercice duplique ($($exercise.id))")
                        } else {
                            $exerciseIds[$exercise.id] = $true
                        }
                    }
                    Validate-Exercise $path $subtheme.id $exercise
                }
            }
        }
    }
}

function Validate-FrenchLibrary($path, $data) {
    $required = @('spelling', 'conjugation', 'homophones', 'grammar')
    foreach ($section in $required) {
        if (-not (Is-PlainObject $data.$section)) {
            Add-Issue("${path}: section absente ($section)")
        }
    }
}

function Validate-FrenchLibrarySection($path, $sectionName, $data) {
    if (-not (Is-PlainObject $data)) {
        Add-Issue("${path}: section invalide ($sectionName)")
    }

    if ($sectionName -eq 'reading') {
        foreach ($category in $data.PSObject.Properties) {
            if (-not ($category.Value -is [System.Collections.IList]) -or $category.Value.Count -eq 0) {
                Add-Issue("${path}: catégorie de lecture vide ou invalide ($($category.Name))")
                continue
            }

            foreach ($entry in $category.Value) {
                if (-not (Is-PlainObject $entry)) {
                    Add-Issue("${path}: entrée de lecture invalide ($($category.Name))")
                    break
                }

                if (-not (Is-NonEmptyString $entry.text)) {
                    Add-Issue("${path}: texte absent en lecture ($($category.Name))")
                    break
                }

                if (-not ($entry.syllables -is [System.Collections.IList]) -or $entry.syllables.Count -eq 0) {
                    Add-Issue("${path}: syllabes absentes en lecture ($($category.Name))")
                    break
                }

                $badSyllable = $entry.syllables | Where-Object { -not (Is-NonEmptyString $_) } | Select-Object -First 1
                if ($badSyllable) {
                    Add-Issue("${path}: syllabe invalide en lecture ($($category.Name))")
                    break
                }

                $answer = if (Is-NonEmptyString $entry.answer) { $entry.answer } elseif (Is-NonEmptyString $entry.a) { $entry.a } else { $entry.text }
                if (-not (Is-NonEmptyString $answer)) {
                    Add-Issue("${path}: réponse absente en lecture ($($category.Name))")
                    break
                }

                if (-not ($entry.choices -is [System.Collections.IList]) -or $entry.choices.Count -lt 2) {
                    Add-Issue("${path}: choices invalides en lecture ($($category.Name))")
                    break
                }

                $badChoice = $entry.choices | Where-Object { -not (Is-NonEmptyString $_) } | Select-Object -First 1
                if ($badChoice) {
                    Add-Issue("${path}: choix vide en lecture ($($category.Name))")
                    break
                }

                if ($answer -notin $entry.choices) {
                    Add-Issue("${path}: réponse hors choix en lecture ($($category.Name))")
                    break
                }

                if ($null -ne $entry.silent) {
                    if (-not ($entry.silent -is [System.Collections.IList])) {
                        Add-Issue("${path}: silent invalide en lecture ($($category.Name))")
                        break
                    }
                    $badSilent = $entry.silent | Where-Object {
                        try {
                            ([int]$_) -lt 0
                        } catch {
                            $true
                        }
                    } | Select-Object -First 1
                    if ($badSilent -ne $null) {
                        Add-Issue("${path}: index silent invalide ($($category.Name))")
                        break
                    }
                }
            }
        }
    }

    if ($sectionName -eq 'grammar') {
        foreach ($category in $data.PSObject.Properties) {
            if (-not ($category.Value -is [System.Collections.IList]) -or $category.Value.Count -eq 0) {
                Add-Issue("${path}: catégorie de grammaire vide ou invalide ($($category.Name))")
                continue
            }

            foreach ($entry in $category.Value) {
                if (-not (Is-PlainObject $entry)) {
                    Add-Issue("${path}: entrée de grammaire invalide ($($category.Name))")
                    break
                }

                $isGenderEntry = (Is-NonEmptyString $entry.word) -and (Is-NonEmptyString $entry.gender) -and (Is-NonEmptyString $entry.article)
                $prompt = if (Is-NonEmptyString $entry.question) { $entry.question } else { $entry.sentence }
                $answer = if (Is-NonEmptyString $entry.answer) { $entry.answer } else { $entry.a }
                $isQcmEntry = (Is-NonEmptyString $prompt) -and ($entry.choices -is [System.Collections.IList]) -and $entry.choices.Count -ge 2 -and (Is-NonEmptyString $answer)

                if (-not $isGenderEntry -and -not $isQcmEntry) {
                    Add-Issue("${path}: format de grammaire inconnu ($($category.Name))")
                    break
                }
            }
        }
    }
}

function Validate-FactualDataset($ref, $dataSet) {
    if (-not (Is-PlainObject $dataSet.categories)) {
        Add-Issue("$($ref.DataFile): categories absentes (ref. $($ref.ExerciseId))")
        return
    }
    $pool = $dataSet.categories.$($ref.Category)
    if (-not ($pool -is [System.Collections.IList]) -or $pool.Count -eq 0) {
        Add-Issue("$($ref.DataFile): categorie introuvable ($($ref.Category))")
        return
    }
    foreach ($item in $pool) {
        $choicesSafe = ($item.choices -is [System.Collections.IList]) -and $item.choices.Count -ge 2 -and (@($item.choices) | Where-Object { -not (Is-SafeLessonText $_) }).Count -eq 0
        $contextSafe = ($null -eq $item.context) -or (Is-SafeLessonText $item.context)
        $explanationSafe = ($null -eq $item.explanation) -or (Is-SafeLessonText $item.explanation)
        $audioSafe = ($null -eq $item.audio) -or (Is-SafeLessonText $item.audio)
        if (-not $audioSafe -or -not (Is-PlainObject $item) -or -not (Is-SafeLessonText $item.question) -or -not $choicesSafe -or -not (Is-NonEmptyString $item.answer) -or $item.answer -notin $item.choices -or -not $contextSafe -or -not $explanationSafe) {
            Add-Issue("$($ref.DataFile): question documentaire invalide ou non sure dans $($ref.Category)")
            break
        }
    }
}

function Validate-MatchingDataset($ref, $dataSet) {
    if (-not (Is-PlainObject $dataSet.categories)) {
        Add-Issue("$($ref.DataFile): categories absentes (ref. $($ref.ExerciseId))")
        return
    }
    $pool = $dataSet.categories.$($ref.Category)
    if (-not ($pool -is [System.Collections.IList]) -or $pool.Count -eq 0) {
        Add-Issue("$($ref.DataFile): categorie d'appariement introuvable ($($ref.Category))")
        return
    }
    foreach ($item in $pool) {
        $titleSafe = ($null -eq $item.title) -or (Is-SafeLessonText $item.title)
        $explanationSafe = ($null -eq $item.explanation) -or (Is-SafeLessonText $item.explanation)
        $pairsValid = ($item.pairs -is [System.Collections.IList]) -and $item.pairs.Count -ge 2
        if ($pairsValid) {
            foreach ($pair in $item.pairs) {
                if (-not ($pair -is [System.Collections.IList]) -or $pair.Count -ne 2 -or -not (Is-SafeLessonText $pair[0]) -or -not (Is-SafeLessonText $pair[1])) {
                    $pairsValid = $false
                    break
                }
            }
        }
        if (-not (Is-PlainObject $item) -or -not $titleSafe -or -not $explanationSafe -or -not $pairsValid) {
            Add-Issue("$($ref.DataFile): appariement invalide ou non sur dans $($ref.Category)")
            break
        }
    }
}

function Validate-WordOrderDataset($ref, $dataSet) {
    if (-not (Is-PlainObject $dataSet.categories)) {
        Add-Issue("$($ref.DataFile): categories absentes (ref. $($ref.ExerciseId))")
        return
    }
    $pool = $dataSet.categories.$($ref.Category)
    if (-not ($pool -is [System.Collections.IList]) -or $pool.Count -eq 0) {
        Add-Issue("$($ref.DataFile): categorie de remise en ordre introuvable ($($ref.Category))")
        return
    }
    foreach ($item in $pool) {
        $instructionSafe = ($null -eq $item.instruction) -or (Is-SafeLessonText $item.instruction)
        $explanationSafe = ($null -eq $item.explanation) -or (Is-SafeLessonText $item.explanation)
        if ($item.sentences -is [System.Collections.IList]) {
            $sentencesSafe = ($item.sentences.Count -ge 3) -and (-not ($item.sentences | Where-Object { -not (Is-SafeLessonText $_) }))
            $sentenceSafe = $sentencesSafe
        } else {
            $sentenceSafe = (Is-SafeLessonText $item.sentence) -and ($item.sentence.Trim() -split '\s+').Count -ge 3
        }
        # variantes : autres phrases correctes, faites exactement des mêmes mots que `sentence`
        $variantesOk = $true
        if ($null -ne $item.variantes) {
            if (-not ($item.variantes -is [System.Collections.IList]) -or ($item.sentences -is [System.Collections.IList]) -or $item.sentence -isnot [string]) {
                $variantesOk = $false
            } else {
                $motsAttendus = (($item.sentence.Trim() -split '\s+') | Sort-Object -CaseSensitive) -join [char]1
                foreach ($v in $item.variantes) {
                    if (-not (Is-SafeLessonText $v) -or ((($v.Trim() -split '\s+') | Sort-Object -CaseSensitive) -join [char]1) -cne $motsAttendus) { $variantesOk = $false }
                }
            }
        }
        if (-not (Is-PlainObject $item) -or -not $sentenceSafe -or -not $instructionSafe -or -not $explanationSafe -or -not $variantesOk) {
            Add-Issue("$($ref.DataFile): phrase de remise en ordre invalide ou non sure dans $($ref.Category)")
            break
        }
    }
}

function Validate-BoardDataset($ref, $dataSet) {
    if (-not (Is-PlainObject $dataSet.categories)) {
        Add-Issue("$($ref.DataFile): categories absentes (ref. $($ref.ExerciseId))")
        return
    }
    $pool = $dataSet.categories.$($ref.Category)
    if (-not ($pool -is [System.Collections.IList]) -or $pool.Count -eq 0) {
        Add-Issue("$($ref.DataFile): categorie interactive introuvable ($($ref.Category))")
        return
    }
    foreach ($item in $pool) {
        if ($ref.Type -eq 'map-locate') {
            $zoneIdValid = (Is-SafeLessonText $item.targetZoneId) -and ($item.targetZoneId -match '^[a-zA-Z0-9-]+$')
            $labelValid = Is-SafeLessonText $item.targetLabel
            $promptValid = ($null -eq $item.prompt) -or (Is-SafeLessonText $item.prompt)
            if (-not (Is-PlainObject $item) -or -not $zoneIdValid -or -not $labelValid -or -not $promptValid) {
                Add-Issue("$($ref.DataFile): map-locate invalide dans $($ref.Category)")
                break
            }
            continue
        }
        if ($ref.Type -eq 'memory-match') {
            $pairsValid = ($item.pairs -is [System.Collections.IList]) -and ($item.pairs.Count -ge 3)
            if ($pairsValid) {
                foreach ($pair in $item.pairs) {
                    if (-not ($pair -is [System.Collections.IList]) -or $pair.Count -ne 2 -or -not (Is-SafeLessonText $pair[0]) -or -not (Is-SafeLessonText $pair[1])) {
                        $pairsValid = $false
                        break
                    }
                }
            }
            $titleValid = ($null -eq $item.title) -or (Is-SafeLessonText $item.title)
            $explanationValid = ($null -eq $item.explanation) -or (Is-SafeLessonText $item.explanation)
            if (-not (Is-PlainObject $item) -or -not $pairsValid -or -not $titleValid -or -not $explanationValid) {
                Add-Issue("$($ref.DataFile): memory-match invalide dans $($ref.Category)")
                break
            }
            continue
        }
        if (-not (Is-PlainObject $item) -or -not (Is-SafeLessonText $item.prompt) -or -not (Is-PlainObject $item.board)) {
            Add-Issue("$($ref.DataFile): entree interactive invalide dans $($ref.Category)")
            break
        }

        if ($ref.Type -eq 'tap-features') {
            $featuresValid = ($item.features -is [System.Collections.IList]) -and $item.features.Count -gt 0
            if ($featuresValid) {
                foreach ($feature in $item.features) {
                    $fx = [double]::NaN
                    $fy = [double]::NaN
                    [double]::TryParse([string]$feature.x, [ref]$fx) | Out-Null
                    [double]::TryParse([string]$feature.y, [ref]$fy) | Out-Null
                    if (-not (Is-PlainObject $feature) -or -not (Is-NonEmptyString $feature.id) -or [double]::IsNaN($fx) -or [double]::IsNaN($fy) -or -not ($feature.correct -is [bool])) {
                        $featuresValid = $false
                        break
                    }
                }
            }
            if (-not $featuresValid) {
                Add-Issue("$($ref.DataFile): tap-features invalide dans $($ref.Category)")
                break
            }
        }

        if ($ref.Type -eq 'shape-classify') {
            $figuresValid = ($item.figures -is [System.Collections.IList]) -and $item.figures.Count -gt 0
            $bucketsValid = ($item.buckets -is [System.Collections.IList]) -and $item.buckets.Count -gt 1
            $answerValid2 = Is-PlainObject $item.answer
            if (-not $figuresValid -or -not $bucketsValid -or -not $answerValid2) {
                Add-Issue("$($ref.DataFile): shape-classify invalide dans $($ref.Category)")
                break
            }
        }

        if ($ref.Type -eq 'point-on-grid') {
            $target = $item.task.target
            if (-not (Is-PlainObject $item.task) -or -not ($target -is [System.Collections.IList]) -or $target.Count -ne 2) {
                Add-Issue("$($ref.DataFile): point-on-grid invalide dans $($ref.Category)")
                break
            }
            # La grille a width colonnes et height lignes, numérotées à partir de 0 : une cible au-delà n'a aucune intersection.
            if ($null -ne $item.board -and $null -ne $item.board.width -and $null -ne $item.board.height) {
                $largeur = [double]$item.board.width
                $hauteur = [double]$item.board.height
                if ([double]$target[0] -lt 0 -or [double]$target[1] -lt 0 -or [double]$target[0] -gt ($largeur - 1) -or [double]$target[1] -gt ($hauteur - 1)) {
                    Add-Issue("$($ref.DataFile): point-on-grid : cible hors du quadrillage dans $($ref.Category)")
                    break
                }
            }
            # board.outline (facultatif) : contour dessiné derrière la grille, suite de points [x, y].
            if ($null -ne $item.board -and $item.board.PSObject.Properties.Name -contains 'outline') {
                $contour = @($item.board.outline)
                $contourValide = $contour.Count -ge 3
                foreach ($p in $contour) {
                    if (-not ($p -is [System.Collections.IList]) -or $p.Count -ne 2) { $contourValide = $false }
                }
                if (-not $contourValide) {
                    Add-Issue("$($ref.DataFile): point-on-grid : contour invalide dans $($ref.Category)")
                    break
                }
            }
        }

        if ($ref.Type -eq 'symmetry-complete') {
            $givenPointsValid = ($item.givenPoints -is [System.Collections.IList]) -and $item.givenPoints.Count -gt 0
            $targetPointsValid = ($item.targetPoints -is [System.Collections.IList]) -and $item.targetPoints.Count -gt 0
            if (-not $givenPointsValid -or -not $targetPointsValid) {
                Add-Issue("$($ref.DataFile): symmetry-complete invalide dans $($ref.Category)")
                break
            }
        }

        if ($ref.Type -eq 'number-line-place') {
            $tickCountVal = 0
            $boardValid = (Is-PlainObject $item.board) -and [int]::TryParse([string]$item.board.tickCount, [ref]$tickCountVal) -and $tickCountVal -ge 2
            $targetIndexVal = -1
            $targetValid = $boardValid -and (Is-PlainObject $item.task) -and [int]::TryParse([string]$item.task.targetIndex, [ref]$targetIndexVal) -and $targetIndexVal -ge 0 -and $targetIndexVal -lt $tickCountVal
            if (-not $boardValid -or -not $targetValid) {
                Add-Issue("$($ref.DataFile): number-line-place invalide dans $($ref.Category)")
                break
            }
        }

        if ($ref.Type -eq 'number-line-frame') {
            $tickCountVal = 0
            $boardValid = (Is-PlainObject $item.board) -and [int]::TryParse([string]$item.board.tickCount, [ref]$tickCountVal) -and $tickCountVal -ge 2
            $indices = $item.targetIndices
            $indicesValid = $boardValid -and ($indices -is [System.Collections.IList]) -and $indices.Count -eq 2
            if ($indicesValid) {
                $parsedIndices = @()
                foreach ($rawIndex in $indices) {
                    $indexVal = -1
                    if (-not [int]::TryParse([string]$rawIndex, [ref]$indexVal) -or $indexVal -lt 0 -or $indexVal -ge $tickCountVal) {
                        $indicesValid = $false
                        break
                    }
                    $parsedIndices += $indexVal
                }
                if ($indicesValid -and $parsedIndices[0] -eq $parsedIndices[1]) {
                    $indicesValid = $false
                }
            }
            if (-not $boardValid -or -not $indicesValid) {
                Add-Issue("$($ref.DataFile): number-line-frame invalide dans $($ref.Category)")
                break
            }
        }

        if ($ref.Type -eq 'angle-measure') {
            $answerDegrees = [double]::NaN
            [double]::TryParse([string]$item.answerDegrees, [ref]$answerDegrees) | Out-Null
            $answerValid = -not [double]::IsNaN($answerDegrees) -and $answerDegrees -ge 0 -and $answerDegrees -le 360
            $choicesValid = $false
            if (($item.choices -is [System.Collections.IList]) -and $item.choices.Count -ge 3) {
                $choicesValid = $true
                $matchesAnswer = $false
                foreach ($choice in $item.choices) {
                    $choiceVal = [double]::NaN
                    [double]::TryParse([string]$choice, [ref]$choiceVal) | Out-Null
                    if ([double]::IsNaN($choiceVal) -or $choiceVal -lt 0 -or $choiceVal -gt 360) {
                        $choicesValid = $false
                        break
                    }
                    if ($choiceVal -eq $answerDegrees) {
                        $matchesAnswer = $true
                    }
                }
                if (-not $matchesAnswer) {
                    $choicesValid = $false
                }
            }
            # Champs facultatifs du tracé : orientation du rapporteur (baseAngle, degrés) et graduation de degré en degré (fine).
            $baseAngleValid = $true
            $fineValid = $true
            if ($null -ne $item.drawing) {
                if ($item.drawing.PSObject.Properties['baseAngle']) {
                    $baseAngleVal = [double]::NaN
                    [double]::TryParse([string]$item.drawing.baseAngle, [ref]$baseAngleVal) | Out-Null
                    $baseAngleValid = -not [double]::IsNaN($baseAngleVal) -and [math]::Abs($baseAngleVal) -le 360
                }
                if ($item.drawing.PSObject.Properties['fine']) {
                    $fineValid = ($item.drawing.fine -is [bool])
                }
            }
            if (-not $answerValid -or -not $choicesValid -or -not $baseAngleValid -or -not $fineValid) {
                Add-Issue("$($ref.DataFile): angle-measure invalide dans $($ref.Category)")
                break
            }
        }

        if ($ref.Type -eq 'construction-report') {
            $widthVal = 0
            $heightVal = 0
            $boardValid = [int]::TryParse([string]$item.board.width, [ref]$widthVal) -and [int]::TryParse([string]$item.board.height, [ref]$heightVal) -and $widthVal -ge 2 -and $heightVal -ge 2
            $inGrid = {
                param($point)
                if (-not ($point -is [System.Collections.IList]) -or $point.Count -ne 2) { return $false }
                $px = 0
                $py = 0
                if (-not [int]::TryParse([string]$point[0], [ref]$px)) { return $false }
                if (-not [int]::TryParse([string]$point[1], [ref]$py)) { return $false }
                return ($px -ge 0 -and $px -lt $widthVal -and $py -ge 0 -and $py -lt $heightVal)
            }
            $centerValid = $boardValid -and (& $inGrid $item.center)
            $radiusVal = 0
            $radiusValid = [int]::TryParse([string]$item.radius, [ref]$radiusVal) -and $radiusVal -ge 1
            $candidates = $item.candidates
            $candidatesValid = ($candidates -is [System.Collections.IList]) -and $candidates.Count -ge 2
            $exactCount = 0
            if ($centerValid -and $radiusValid -and $candidatesValid) {
                foreach ($point in $candidates) {
                    if (-not (& $inGrid $point)) {
                        $candidatesValid = $false
                        break
                    }
                    $dx = [int]$point[0] - [int]$item.center[0]
                    $dy = [int]$point[1] - [int]$item.center[1]
                    if (($dx * $dx + $dy * $dy) -eq ($radiusVal * $radiusVal)) {
                        $exactCount++
                    }
                }
            }
            if (-not $centerValid -or -not $radiusValid -or -not $candidatesValid -or $exactCount -ne 1) {
                Add-Issue("$($ref.DataFile): construction-report invalide dans $($ref.Category)")
                break
            }
        }
    }
}

function Validate-TimelineDataset($ref, $dataSet) {
    if (-not (Is-PlainObject $dataSet.grades)) {
        Add-Issue("$($ref.DataFile): grades absents (réf. $($ref.ExerciseId))")
        return
    }

    $gradeId = [string]$ref.Grade
    $gradeData = $dataSet.grades.$gradeId
    if (-not (Is-PlainObject $gradeData)) {
        Add-Issue("$($ref.DataFile): grade introuvable ($gradeId)")
        return
    }

    if (-not ($gradeData.events -is [System.Collections.IList]) -or $gradeData.events.Count -eq 0) {
        Add-Issue("$($ref.DataFile): events absents pour $gradeId")
        return
    }
    if (-not ($gradeData.timelines -is [System.Collections.IList]) -or $gradeData.timelines.Count -eq 0) {
        Add-Issue("$($ref.DataFile): timelines absentes pour $gradeId")
        return
    }

    $eventIds = @{}
    $periodIds = @{}
    foreach ($period in @($gradeData.periods)) {
        if (Is-NonEmptyString $period.id) {
            $periodIds[$period.id] = $true
        }
    }

    foreach ($event in $gradeData.events) {
        if (-not (Is-PlainObject $event) -or -not (Is-NonEmptyString $event.id) -or -not (Is-NonEmptyString $event.label) -or $null -eq $event.year -or -not (Is-NonEmptyString $event.period)) {
            Add-Issue("$($ref.DataFile): event invalide pour $gradeId")
            return
        }
        if ($eventIds.ContainsKey($event.id)) {
            Add-Issue("$($ref.DataFile): event dupliqué ($($event.id)) pour $gradeId")
        } else {
            $eventIds[$event.id] = $event
        }
        if ($periodIds.Count -gt 0 -and -not $periodIds.ContainsKey($event.period)) {
            Add-Issue("$($ref.DataFile): période inconnue pour event $($event.id)")
        }
    }

    $timeline = @($gradeData.timelines) | Where-Object { $_.id -eq $ref.TimelineId } | Select-Object -First 1
    if (-not $timeline) {
        Add-Issue("$($ref.DataFile): timeline introuvable ($($ref.TimelineId))")
        return
    }
    if (-not (Is-NonEmptyString $timeline.mode) -or $timeline.mode -notin @('order', 'place')) {
        Add-Issue("$($ref.DataFile): mode invalide pour timeline $($ref.TimelineId)")
    }
    if ($timeline.mode -ne $ref.Mode) {
        Add-Issue("$($ref.DataFile): mode incohérent pour timeline $($ref.TimelineId)")
    }
    if (-not ($timeline.items -is [System.Collections.IList]) -or $timeline.items.Count -eq 0) {
        Add-Issue("$($ref.DataFile): items absents pour timeline $($ref.TimelineId)")
    } else {
        foreach ($id in $timeline.items) {
            if (-not $eventIds.ContainsKey($id)) {
                Add-Issue("$($ref.DataFile): event introuvable dans timeline $($ref.TimelineId) ($id)")
            }
        }
    }
    if ($timeline.mode -eq 'place') {
        if (-not ($timeline.range -is [System.Collections.IList]) -or $timeline.range.Count -ne 2) {
            Add-Issue("$($ref.DataFile): range invalide pour timeline $($ref.TimelineId)")
        }
        if (-not (Is-PositiveInteger $timeline.step)) {
            Add-Issue("$($ref.DataFile): step invalide pour timeline $($ref.TimelineId)")
        }
    }
}

$script:ResolvedDataDir = Get-ProjectPath $DataDir
if (-not (Test-Path $script:ResolvedDataDir)) {
    throw "Data directory not found: $script:ResolvedDataDir"
}

$script:Issues = New-Object System.Collections.ArrayList
$script:ExerciseRefs = @()

$files = Get-ChildItem -Path $script:ResolvedDataDir -Filter *.json -Recurse | Sort-Object FullName
if (-not $IncludeLegacy) {
    $files = $files | Where-Object { $_.Name -ne 'cpold.json' }
}

$parsed = @{}
foreach ($file in $files) {
    $relativePath = ('data/' + (Get-RelativeDataPath $script:ResolvedDataDir $file.FullName))
    try {
        # -Encoding UTF8 : Windows PowerShell 5.1 lit sinon un fichier sans BOM en ANSI (accents en mojibake).
        $parsed[$file.Name] = Get-Content $file.FullName -Raw -Encoding UTF8 | ConvertFrom-Json
        $parsed[$relativePath] = $parsed[$file.Name]
    } catch {
        Add-Issue("JSON invalide: $relativePath - $($_.Exception.Message)")
    }
}

if ($parsed.ContainsKey('index.json')) {
    Validate-IndexData 'data/index.json' $parsed['index.json']
} else {
    Add-Issue('data/index.json manquant')
}

$frenchSectionPaths = @{
    spelling = 'data/french/spelling.json'
    conjugation = 'data/french/conjugation.json'
    homophones = 'data/french/homophones.json'
    grammar = 'data/french/grammar.json'
    reading = 'data/french/reading.json'
}

$frenchSectionKeys = @($frenchSectionPaths.Keys)
$missingFrenchSections = $frenchSectionKeys | Where-Object { -not $parsed.ContainsKey($frenchSectionPaths[$_]) }

foreach ($sectionName in $frenchSectionKeys) {
    $sectionPath = $frenchSectionPaths[$sectionName]
    if ($parsed.ContainsKey($sectionPath)) {
        Validate-FrenchLibrarySection $sectionPath $sectionName $parsed[$sectionPath]
    }
}

foreach ($sectionName in $missingFrenchSections) {
    Add-Issue(($frenchSectionPaths[$sectionName]) + ': section modulaire manquante (' + $sectionName + ')')
}

if ($missingFrenchSections.Count -eq $frenchSectionKeys.Count) {
    Add-Issue('Bibliothèque française absente: data/french/*.json manquants')
}

foreach ($entry in $parsed.GetEnumerator()) {
    if ($entry.Key -notmatch '^[^/]+\.json$') { continue }
    if ($entry.Key -eq 'index.json') { continue }

    $hasSubjects = ($entry.Value.subjects -is [System.Collections.IList]) -and $entry.Value.subjects.Count -gt 0
    if ($entry.Value.gradeId -and $hasSubjects) {
        Validate-GradeData ("data/" + $entry.Key) $entry.Value
    }
}

foreach ($ref in $script:ExerciseRefs) {
    $targetName = [IO.Path]::GetFileName($ref.DataFile)
    if (-not $parsed.ContainsKey($targetName)) {
        Add-Issue("$($ref.GradeFile): dataFile introuvable pour $($ref.ExerciseId) ($($ref.DataFile))")
        continue
    }

    $dataSet = $parsed[$targetName]
    if ($ref.Type -eq 'factual-qcm') {
        Validate-FactualDataset $ref $dataSet
    } elseif ($ref.Engine -eq 'timeline') {
        Validate-TimelineDataset $ref $dataSet
    } elseif ($ref.Engine -eq 'matching') {
        Validate-MatchingDataset $ref $dataSet
    } elseif ($ref.Engine -eq 'word-order') {
        Validate-WordOrderDataset $ref $dataSet
    } elseif ($ref.Engine -eq 'board-interactive') {
        Validate-BoardDataset $ref $dataSet
    }
}

if ($script:Issues.Count -gt 0) {
    Write-Host "DATA_VALIDATION_FAILED"
    $script:Issues | ForEach-Object { Write-Host "- $_" }
    exit 1
}

Write-Host "DATA_VALIDATION_OK"
Write-Host "Files checked:" $files.Count
Write-Host "Exercise references checked:" $script:ExerciseRefs.Count
