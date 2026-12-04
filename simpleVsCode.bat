set old=%cd%
cd ..

if "%githubdir%" == "" ( echo please set githubdir dir  & pause )

set jdk1701=%githubdir%/jdk/jdk-17.0.1/bin
if not exist %jdk1701%  ( echo is not exist %jdk1701% & pause )

set path=%path%;%jdk1701%

cd %old%

set extensions_dir=%cd%

cd ../vscode_1_53_2_package/tmp

code --extensions-dir "%extensions_dir%"