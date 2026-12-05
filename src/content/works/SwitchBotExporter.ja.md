## 概要

SwitchBotExporterは、SwitchBot機器から温度、湿度、電池残量などを取得し、Prometheusで収集できる形式で公開するLinux向けのツールです。機器が発信するBluetooth Low Energy（BLE）のアドバタイズをBlueZで直接受信するため、SwitchBotのクラウドAPIやHubは不要です。

## 制作の背景

SwitchBot機器のデータをGrafanaで可視化したいと思ったのがきっかけです。SwitchBotのAPIは設定に手間がかかり、機器はBLEでもデータを送っていたので、そのデータを直接受信する仕組みをPythonで作りました。

Python版では、ときどきBLEのデータを受信できなくなることがありました。安定してデータを集められるように、Goへ移植しました。

## Python版からGo版への移行

Raspberry Pi Zero W向けのARMv6バイナリを用意し、Pythonやbluepyをインストールせずに運用できるようにしました。既存の監視設定を引き継げるよう、Prometheusのメトリクス名やラベルは旧版と同じにしています。

一度だけスキャンして結果をJSONで確認するモードと、定期的にスキャンして結果を `/metrics` で公開するモードがあります。定期スキャンでは、設定ファイルに登録した機器だけを公開し、機器ごとに指定した名前をラベルに使います。

## BLE受信とデコード

BlueZからデータを受け取る処理と、機種ごとのデコード処理を分けました。機種の判定に使うService Dataより先にManufacturer Dataが届くことがあります。その場合はMACアドレスごとにデータを一時保存し、機種が分かってからデコードします。

BLEのスキャンに失敗してもHTTPサーバーは応答を続けます。スキャンは待ち時間を段階的に延ばしながら再試行し、Prometheusからは直近のスキャン結果やエラー回数を確認できます。

## Raspberry Pi Zero Wでの検証

旧版の設定を引き継ぎ、Raspberry Pi Zero Wで稼働していたサービスをGo版に切り替えました。切り替え後に9台を検出し、比較対象の61系列すべてで旧版と系列名・ラベルの組が一致しました。systemdでの再起動後も、スキャンが続くことを確認しています。[検証記録](https://github.com/Surigoma/SwitchBotExporter/blob/main/docs/records/verification.md)

## 使用技術

- Go / Linux / systemd
- Raspberry Pi Zero W / ARMv6
- Bluetooth Low Energy / BlueZ / D-Bus
- Prometheus
