# 圣诞快乐 · jiangge-christmas-tree

把合照挂到一棵会下雪的 3D 圣诞树上。张开双手，星光散开。轻轻一捏，照片就来到眼前。

[![圣诞树、情侣插画与星光爱心的动态预览，点击观看完整宣传片](docs/preview.gif)](https://raw.githubusercontent.com/evander0x/jiangge-christmas-tree/main/docs/jiangge-christmas-tree.mp4)

**[观看完整宣传片 · 30 秒，含配乐](https://raw.githubusercontent.com/evander0x/jiangge-christmas-tree/main/docs/jiangge-christmas-tree.mp4)**　·　[下载 MP4](https://github.com/evander0x/jiangge-christmas-tree/raw/refs/heads/main/docs/jiangge-christmas-tree.mp4?download=1)

## 本地打开

[下载项目 ZIP](https://github.com/evander0x/jiangge-christmas-tree/archive/refs/heads/main.zip) 或克隆仓库。解压后在 Mac 上双击「启动圣诞树.command」。也可在本目录运行 `python3 start.py`。需要 Python 3，推荐 Chrome。只在本机 127.0.0.1 启动服务，终端按 Ctrl+C 退出。请通过启动脚本打开，网页使用模块和本地资源路径。

拖动旋转，滚轮缩放，点击金色球或左侧缩略图看照片。点「放入我的照片」临时换图。固定更换时，将图片放入 app/photos，编辑 app/custom-config.json 的 photos、lighting.photoCount 和 configVersion。点「开启手势」才使用摄像头。已附本地模型，实际识别效果取决于摄像头、浏览器与光线。

## 制作宣传片

macOS 上安装 Node.js 20、Chrome、FFmpeg 后，进入 cine 运行 `bash build.sh`，输出 30 秒、24 fps 的 jiangge-christmas-tree.mp4。建议预留 500 MB。使用 macOS 宋体与 Georgia。运行时自动启动临时无头 Chrome。
- app/dream.js 控制极光、雪花和三维灯带。app/jiangge.js 将效果接入互动页面。
- cine/movie.js 控制摄像机、照片特写、字幕与片名粒子。演示造型由网页按钮触发，照片展开为影片特效。
- cine/art.js 使用 app/photos 下三幅 AI 生成的情侣动漫插画进行取景。更换影片照片时也要替换这里的素材和相应取景坐标，网页运行时上传不会改动已导出的视频。
- cine/score.mjs 合成配乐。重新生成时粒子分布可能不同。

## 来源

本项目基于 Iris-change 的 [shiguang-christmas-tree](https://github.com/Iris-change/shiguang-christmas-tree/tree/971f7b0112e8d4a0bf1e6cf2d9a35cb3014bbf72) 制作。保留原应用代码和原作者信息。依赖包括原项目 Three.js、MediaPipe Tasks Vision 1.2.3 和 Google Hand Landmarker 模型。

三幅插画均为本次 AI 生成的虚构成年情侣，原始三联图见 cine/illustrations.png。
