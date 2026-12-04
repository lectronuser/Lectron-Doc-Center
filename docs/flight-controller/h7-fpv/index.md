# Lectron H7 FPV

![Lectron H7 FPV](../../images/flight-controller/h7-fpv/h7-fpv.png)

The **Lectron H7 FPV** is a compact FPV flight controller built around the STM32H743, with an onboard analog OSD and 16 MB dataflash. It is the entry point of Lectron's FPV line; the [H7 FPV Pro](../h7-fpv-pro/index.md) adds an onboard barometer and compass, CAN and connector-only wiring.

## **Specifications**

| Feature | Value |
| --- | --- |
| **FMU Processor** | STM32H743 · Arm Cortex-M7, 480 MHz, 2 MB flash, 1 MB RAM |
| **IMU** | ICM-42688-P (SPI1) |
| **Barometer** | None onboard (external I2C on SCL1/SDA1 or SCL4/SDA4) |
| **Magnetometer** | None onboard (external compass on SCL1/SDA1) |
| **Storage** | microSD · W25Q128JV 16 MB dataflash |
| **OSD** | AT7456E analog OSD |
| **Power Input** | 4S - 12S LiPo on VIN |
| **Power** | Analog battery sensing on PWM1; 5 V, 12 V and 3.3 V outputs |
| **UARTs** | 4 (UART7, USART1, DEBUG, ESC telemetry RX) |
| **RC** | Timer input on the RX5 pad (PPM, S.BUS, DSM, iBUS, SUMD, SRXL) |
| **PWM Outputs** | 9 (6 DShot, 4 bi-directional DShot) |
| **I2C** | 2 external buses (SCL1/SDA1, SCL4/SDA4) |
| **CAN** | - |
| **USB** | Type-C |
| **Firmware** | ArduPilot, PX4, INAV, Betaflight |
| **Operating Temperature** | -20 °C to +80 °C |
| **Dimensions** | 35.97 × 35.97 × 7.79 mm |
| **Mounting** | 30.5 × 30.5 mm |
| **Weight** | 9 g |

## **UART Mapping**

| Serial | UART | Default protocol | Port | Notes |
| --- | --- | --- | --- | --- |
| SERIAL0 | OTG1 | MAVLink2 | USB |  |
| SERIAL1 | UART7 | MAVLink2 | TX7 / RX7 | Telemetry |
| SERIAL2 | USART1 | GPS | TX1 / RX1 |  |
| SERIAL3 | USART3 | None | DEBUG |  |
| SERIAL4 | USART2 | ESC Telemetry | PWM1 | RX only |

## **RC Input**

RC input is on the **RX5** pad, which is a timer input (not a UART). It supports all unidirectional protocols: PPM, S.BUS, DSM, iBUS, SUMD and SRXL. FPort on this pad gives RC only, without telemetry; CRSF/ELRS and SRXL2 need a full UART such as TX7/RX7. To use CRSF/ELRS, SRXL2 or FPort with telemetry, connect the receiver to a full UART and set `SERIALn_PROTOCOL` = `23` (RCIN). FPort needs `SERIALn_OPTIONS` = `15`, CRSF `0`, SRXL2 `4` (TX pin only). See [Radio Control Systems](https://ardupilot.org/copter/docs/common-rc-systems.html).

## **PWM Outputs**

| Output | SERVO | Timer group | DShot | Bi-dir DShot |
| --- | --- | --- | --- | --- |
| FMU_CH1-4 | 1-4 | TIM1 | Yes | Yes |
| PWM5-6 | 5-6 | TIM4 | Yes | No |
| PWM7-8 | 7-8 | TIM5 | No | No |
| PWM9 | 9 | TIM15 | No | No |

Outputs 1-4 are on the PWM1 (ESC) connector, outputs 5-9 on the PWM5-PWM9 pads. For bi-directional DShot on outputs 1-4 set `SERVO_BLH_MASK` and `SERVO_BLH_BDMASK` to `15`.

## **I2C Buses**

| I2C | Connected to | Type |
| --- | --- | --- |
| I2C1 | SCL1/SDA1 pads (GPS/compass module, external barometer) | External |
| I2C4 | SCL4/SDA4 pads (external barometer) | External |
