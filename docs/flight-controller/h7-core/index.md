# Lectron H7 Core

![Lectron H7 Core](../../images/flight-controller/h7-core/h7-core.webp)

The **Lectron H7 Core** is a flight controller that follows the Pixhawk FMUv6X standard: an STM32H753 FMU module plugs into a carrier board through the Pixhawk Autopilot Bus (PAB) connector.

## **Specifications**

| Feature | Value |
| --- | --- |
| **FMU Processor** | STM32H753 · Arm Cortex-M7, 480 MHz, 2 MB flash, 1 MB RAM |
| **IO Processor** | STM32F103 · Arm Cortex-M3, 72 MHz |
| **IMU** | ICM-45686 (SPI2)<br>BMI088 (SPI3)<br>ICM-42688-P (SPI1) |
| **Barometer** | BMP581 (I2C4)<br>MS5611 (I2C2) |
| **Magnetometer** | BMM350 (I2C4) |
| **IMU Heater** | Yes, `BRD_HEAT_TARG` (default 45 °C) |
| **Storage** | FM25V02A FRAM · 24LC64 EEPROM · microSD |
| **Power Input** | 5 V on POWER A and POWER B (I2C power modules) |
| **5 V Peripheral Output** | 1.5 A total |
| **PWM Outputs** | 8 × Main<br>8 × FMU |
| **Interface** | DSM/SBUS RC<br>TELEM1, TELEM2, TELEM3<br>GPS1, GPS2<br>CAN1, CAN2<br>UART4, I2C3<br>SPI6<br>ETH (100 Mbps)<br>POWER A, POWER B<br>AD&IO<br>FMU DEBUG, IO DEBUG<br>PWM OUTPUTS |
| **USB** | Type-C and JST-GH |
| **Firmware** | ArduPilot, PX4 |
| **Operating Temperature** | -25 °C to +75 °C (estimated) |

## **UART Mapping**

| Serial | UART | Default protocol | Port |
| --- | --- | --- | --- |
| SERIAL0 | OTG1 | MAVLink2 | USB |
| SERIAL1 | UART7 | MAVLink2 | TELEM1 |
| SERIAL2 | UART5 | MAVLink2 | TELEM2 |
| SERIAL3 | USART1 | GPS | GPS1 |
| SERIAL4 | UART8 | GPS | GPS2 |
| SERIAL5 | USART2 | None | TELEM3 |
| SERIAL6 | UART4 | None | UART4 |
| SERIAL7 | USART3 | None | FMU DEBUG |

USART6 is the internal FMU ↔ IOMCU link and is not available as a serial port.

## **PWM Outputs**

| Output | SERVO | Timer group | DShot | Bi-dir DShot |
| --- | --- | --- | --- | --- |
| M1-M2 | 1-2 | TIM2 (IOMCU) | No | No |
| M3-M4 | 3-4 | TIM4 (IOMCU) | No | No |
| M5-M8 | 5-8 | TIM3 (IOMCU) | No | No |
| A1-A4 | 9-12 | TIM5 | Yes | Yes |
| A5-A6 | 13-14 | TIM4 | Yes | No |
| A7-A8 | 15-16 | TIM12 | No | No |

Outputs in the same timer group must use the same rate and protocol. For bi-directional DShot on A1-A4 set `SERVO_BLH_MASK` and `SERVO_BLH_BDMASK` to `3840`.

## **I2C Buses**

| Bus | I2C | Connected to | Type |
| --- | --- | --- | --- |
| 0 | I2C4 | BMP581, BMM350, 24LC64 (FMU module) | Internal |
| 1 | I2C1 | GPS1, POWER A | External |
| 2 | I2C2 | MS5611, GPS2, POWER B | External |
| 3 | I2C3 | I2C3, UART4 | External |
