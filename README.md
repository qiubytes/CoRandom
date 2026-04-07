构建windows版本：
- vs 2026安装 C++桌面开发：勾选Win 11 Sdk 、C++/CLI 支持、MSVC v143 2022
- 打开 x64 Native Tool Command  通过命令行打开  cocos  creator 进行构建
-  x64 Native Tool Command 打开proj目录，执行 nmake
- 如果乱码 ，先执行 chcp 65001 再执行执行 nmake，等待十多分钟构建成功 
- 编译release版本：nmake /f Makefile CFG=Release