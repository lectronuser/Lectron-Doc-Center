# Flight Controllers

Lectron standalone flight controllers are built around the STM32H7 family and run ArduPilot and PX4; the FPV boards also support INAV and Betaflight.

## **Products**

| Product | Description |
| --- | --- |
| [Lectron H7 Core](h7-core/index.md) | Pixhawk FMUv6X flight controller: FMU module on a carrier board, IO co-processor, 16 PWM outputs, Ethernet. |
| [Lectron H7 Matrix](h7-matrix/index.md) | Compact flight controller with 14 PWM outputs, 2 CAN buses and Ethernet. |
| [Lectron H7 FPV Pro](h7-fpv-pro/index.md) | FPV flight controller with analog OSD, barometer, CAN and connector-only wiring. |
| [Lectron H7 FPV](h7-fpv/index.md) | Compact FPV flight controller with analog OSD and 16 MB dataflash. |

## **Comparison**

| Feature | H7 Core | H7 Matrix | H7 FPV Pro | H7 FPV |
| --- | --- | --- | --- | --- |
| **FMU Processor** | STM32H753 | STM32H753 | STM32H743 | STM32H743 |
| **IO Processor** | STM32F103 | - | - | - |
| **Power Input** | 5V (2 × I2C power port) | 5V - 5.5V (1 × I2C power port) | 4S - 12S LiPo (POWER / PWM1) | 4S - 12S LiPo (VIN / PWM1) |
| **IMU** | ICM-45686<br>BMI088<br>ICM-42688-P | ICM-45686<br>ICM-42688-P | ICM-42688-P | ICM-42688-P |
| **Barometer** | Bosch BMP581<br>TE MS5611 | Bosch BMP581 | Bosch BMP581 | - (external I2C) |
| **Magnetometer** | Bosch BMM350 | IST8310 | IST8310 | - (external I2C) |
| **Storage** | microSD & FRAM | microSD & FRAM | microSD | microSD & 16 MB dataflash |
| **OSD** | - | - | AT7456E analog | AT7456E analog |
| **Software Support** | PX4<br>ArduPilot | PX4<br>ArduPilot | PX4<br>ArduPilot<br>INAV<br>Betaflight | PX4<br>ArduPilot<br>INAV<br>Betaflight |
| **PWM Outputs** | 8 × Main<br>8 × FMU | 14 × FMU | 9 × FMU | 9 × FMU |
| **Interface** | DSM/SBUS RC<br>TELEM1, TELEM2, TELEM3<br>GPS1, GPS2<br>CAN1, CAN2<br>UART4, I2C3<br>SPI6<br>ETH (100 Mbps)<br>POWER A, POWER B<br>AD&IO<br>FMU DEBUG, IO DEBUG<br>PWM OUTPUTS | SBUS RC<br>TELEM1, TELEM2<br>GPS1, GPS2<br>CAN 1A, CAN 1B, CAN 2<br>UART4, I2C2<br>ETH (100 Mbps)<br>POWER IN<br>DEBUG<br>PWM OUTPUTS | SBUS IN<br>TELEM1<br>GPS<br>CAN<br>POWER<br>VIDEO IN, VIDEO OUT<br>DEBUG<br>PWM1 (ESC), PWM2 OUT | RX5 (RC)<br>TX7 / RX7 (telemetry)<br>TX1 / RX1 (GPS)<br>SCL1 / SDA1, SCL4 / SDA4<br>CAM IN, CAM TX<br>DEBUG<br>PWM1 (ESC), PWM5-PWM9 pads |
| **USB** | Type-C & JST-GH | Type-C | Type-C | Type-C |
| **Operating Temperature** | -25°C to +75°C (estimated) | -25°C to +75°C (estimated) | -25°C to +75°C (estimated) | -25°C to +75°C (estimated) |
| **Dimensions** | 83.1 × 44.6 × 27.85 mm | 40.1 × 39.5 × 18.0 mm | 35.97 × 35.97 × 8.94 mm | 35.97 × 35.97 × 7.79 mm |
| **Weight** | 110 g | 35 g | 9 g | 9 g |
