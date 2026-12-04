# Lectron H7 Matrix

![Lectron H7 Matrix](../../images/flight-controller/h7-matrix/h7-matrix.png)

The **Lectron H7 Matrix** is a compact standalone flight controller for platforms that need many outputs: 14 PWM outputs, two CAN buses and 100 Mbps Ethernet on an STM32H753 processor.

## **Specifications**

| Feature | Value |
| --- | --- |
| **FMU Processor** | STM32H753 · Arm Cortex-M7, 480 MHz, 2 MB flash, 1 MB RAM |
| **IO Processor** | - |
| **IMU** | ICM-45686 (SPI1)<br>ICM-42688-P (SPI2) |
| **Barometer** | BMP581 (I2C2) |
| **Magnetometer** | IST8310 (I2C4) |
| **Storage** | FM25V02A FRAM · AT24C02D EEPROM · microSD |
| **Power Input** | 5 V - 5.5 V on POWER IN (INA238 I2C power module by default) |
| **UARTs** | 6 (TELEM1, TELEM2, GPS1, GPS2, UART4, DEBUG) |
| **PWM Outputs** | 14 (9 DShot, M1-M4 bi-directional DShot) |
| **RC** | SBUS RC input |
| **I2C** | 2 external buses (I2C2, I2C3 on UART4) |
| **CAN** | 2 buses on 3 connectors (CAN 1A, CAN 1B, CAN 2) |
| **Ethernet** | 10/100 Mbps (LAN8742A) |
| **USB** | Type-C |
| **Firmware** | ArduPilot, PX4 |
| **Operating Temperature** | -25 °C to +85 °C |
| **Dimensions** | 40.1 × 39.5 × 18.0 mm |
| **Mounting** | 4 × M2, 25.78 × 33.90 mm |
| **Weight** | 35 g |

## **UART Mapping**

| Serial | UART | Default protocol | Port | Notes |
| --- | --- | --- | --- | --- |
| SERIAL0 | OTG1 | MAVLink2 | USB | Type-C |
| SERIAL1 | UART7 | MAVLink2 | TELEM1 | RTS/CTS |
| SERIAL2 | UART5 | MAVLink2 | TELEM2 | RTS/CTS |
| SERIAL3 | USART1 | GPS | GPS1 | Safety switch, LED, buzzer |
| SERIAL4 | UART8 | GPS | GPS2 |  |
| SERIAL5 | USART3 | None | DEBUG | Also carries SWD; no DMA |
| SERIAL6 | UART4 | None | UART4 | Shares the connector with I2C3 |

## **RC Input**

RC IN is on **12 SBUS RC** and on the SBUS RC row of the output header. It accepts all unidirectional protocols (PPM, S.BUS, DSM, iBUS, SUMD, SRXL). To use CRSF/ELRS, SRXL2 or FPort with telemetry, connect the receiver to a full UART and set `SERIALn_PROTOCOL` = `23` (RCIN). FPort needs `SERIALn_OPTIONS` = `15`, CRSF `0`, SRXL2 `4` (TX pin only). See [Radio Control Systems](https://ardupilot.org/copter/docs/common-rc-systems.html).

## **PWM Outputs**

| Output | SERVO | Timer group | DShot | Bi-dir DShot |
| --- | --- | --- | --- | --- |
| M1-M4 | 1-4 | TIM5 | Yes | Yes |
| M5-M6 | 5-6 | TIM4 | Yes | No |
| M7-M8 | 7-8 | TIM12 | No | No |
| M9, M14 | 9, 14 | TIM1 | No | No |
| M10-M12 | 10-12 | TIM8 | Yes | No |
| M13 | 13 | TIM15 | No | No |

Outputs in the same timer group must use the same rate and protocol. For bi-directional DShot on M1-M4 set `SERVO_BLH_MASK` and `SERVO_BLH_BDMASK` to `15`.

## **I2C Buses**

| Bus | I2C | Connected to | Type |
| --- | --- | --- | --- |
| 0 | I2C4 | IST8310 | Internal |
| 1 | I2C1 | GPS1, POWER IN | External |
| 2 | I2C2 | BMP581, GPS2, I2C2 | External |
| 3 | I2C3 | AT24C02D, UART4 | External |
