Add-Type -AssemblyName UIAutomationClient
Add-Type -AssemblyName System.Windows.Forms

$procs = Get-Process -Name "*credential*" -ErrorAction SilentlyContinue
foreach ($p in $procs) {
    Write-Host "Process: $($p.Id) $($p.ProcessName) Handle: $($p.MainWindowHandle)"
    if ($p.MainWindowHandle -ne 0) {
        try {
            $root = [System.Windows.Automation.AutomationElement]::FromHandle($p.MainWindowHandle)
            $all = $root.FindAll([System.Windows.Automation.TreeScope]::Descendants, [System.Windows.Automation.Condition]::TrueCondition)
            foreach ($elem in $all) {
                $name = $elem.Current.Name
                if ($name) {
                    Write-Host "Element: $name"
                }
            }
        } catch {
            Write-Host "Error: $_"
        }
    }
}
