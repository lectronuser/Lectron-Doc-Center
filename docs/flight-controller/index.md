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
| **PWM Outputs** | 8 × FMU & 8 × IO | 14 × FMU | 9 × FMU | 9 × FMU |
| **UARTs** | 7 | 6 | 4 + RC | 4 + RC |
| **Ports** | RC IN (DSM/SBUS)<br>GPS1, GPS2<br>3 × Telem<br>SPI6<br>3 × I2C<br>AD&IO | RC IN (SBUS)<br>GPS1, GPS2<br>2 × Telem<br>2 × I2C | RC IN (SBUS)<br>GPS + I2C<br>Telem<br>Video in/out | RC IN<br>GPS<br>Telem<br>2 × I2C<br>Video in/out |
| **CAN** | 2 × FMU | 2 × FMU (3 connectors) | 1 × FMU | - |
| **Ethernet** | FMU 100 Mbps | FMU 100 Mbps | - | - |
| **USB** | Type-C & JST-GH | Type-C | Type-C | Type-C |
| **Operating Temperature** | -40°C to +70°C | -25°C to +85°C | -25°C to +85°C | -20°C to +80°C |
| **Dimensions** | 83.1 × 44.6 × 27.85 mm | 40.1 × 39.5 × 18.0 mm | 35.97 × 35.97 × 8.94 mm | 35.97 × 35.97 × 7.79 mm |
| **Weight** | 110 g | 35 g | 9 g | 9 g |
