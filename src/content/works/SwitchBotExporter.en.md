## Overview

SwitchBotExporter collects readings such as temperature, humidity, and battery level from SwitchBot devices and makes them available to Prometheus. It runs on Linux and receives Bluetooth Low Energy (BLE) advertisements directly through BlueZ, without requiring a SwitchBot hub or the cloud API.

## Why I built it

I wanted to visualize readings from my SwitchBot devices in Grafana. Setting up the SwitchBot API took extra work, and the devices already broadcast the readings over BLE, so I wrote a Python exporter to receive them directly.

The Python version would occasionally stop receiving BLE data. I ported the exporter to Go to make data collection more reliable.

## Moving from Python to Go

I built an ARMv6 binary for the Raspberry Pi Zero W that runs without a Python or bluepy installation. It preserves the previous Prometheus metric names and labels so existing monitoring can keep using them.

A one-off scan returns JSON. In continuous mode, the exporter scans periodically and serves results at `/metrics`. It publishes only the devices listed in the configuration file and uses their configured names as labels.

## Receiving and decoding BLE advertisements

The code that receives data from BlueZ is separate from the device-specific decoders. Manufacturer Data can arrive before the Service Data that identifies the device type. When that happens, the exporter buffers the data by MAC address and decodes it once the type is known.

If a BLE scan fails, the HTTP server keeps responding. The exporter retries with backoff and reports the latest scan status and error count as Prometheus metrics.

## Raspberry Pi Zero W verification

I switched the running service on a Raspberry Pi Zero W to the Go build using the existing configuration. After the switch, the exporter detected nine devices and matched the Python exporter's metric names and labels across all 61 series compared. I also verified that scanning continued after a systemd restart. [Verification record (Japanese)](https://github.com/Surigoma/SwitchBotExporter/blob/main/docs/records/verification.md)

## Technologies

- Go / Linux / systemd
- Raspberry Pi Zero W / ARMv6
- Bluetooth Low Energy / BlueZ / D-Bus
- Prometheus
