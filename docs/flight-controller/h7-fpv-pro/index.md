# Lectron H7 FPV Pro

![Lectron H7 FPV Pro](../../images/flight-controller/h7-fpv-pro/h7-fpv-pro-top-bottom.webp)

The **Lectron H7 FPV Pro** is an STM32H743 FPV flight controller with an onboard analog OSD, a barometer and a CAN bus. All interfaces are on connectors, so it can be wired without soldering.

## **Specifications**

| Feature | Value |
| --- | --- |
| **FMU Processor** | STM32H743 · Arm Cortex-M7, 480 MHz, 2 MB flash, 1 MB RAM |
| **IMU** | ICM-42688-P (SPI1) |
| **Barometer** | BMP581 (I2C2) |
| **Magnetometer** | IST8310 (I2C4) |
| **Storage** | microSD |
| **OSD** | AT7456E analog OSD |
| **Power Input** | 4S - 12S LiPo on VIN |
| **Power** | Analog battery sensing on PWM1; 12 V on POWER and VIDEO IN, 5 V on the other connectors |
| **PWM Outputs** | 9 × FMU |
| **Interface** | SBUS IN<br>TELEM1<br>GPS<br>CAN<br>POWER<br>VIDEO IN, VIDEO OUT<br>DEBUG<br>PWM1 (ESC), PWM2 OUT |
| **USB** | Type-C |
| **Firmware** | ArduPilot, PX4, INAV, Betaflight |
| **Operating Temperature** | -25 °C to +75 °C (estimated) |

## **UART Mapping**

| Serial | UART | Default protocol | Port |
| --- | --- | --- | --- |
| SERIAL0 | OTG1 | MAVLink2 | USB |
| SERIAL1 | UART7 | MAVLink2 | TELEM1 |
| SERIAL2 | USART1 | GPS | GPS |
| SERIAL3 | USART3 | None | DEBUG |
| SERIAL4 | USART2 | ESC Telemetry | PWM1 |

## **PWM Outputs**

| Output | SERVO | Timer group | DShot | Bi-dir DShot |
| --- | --- | --- | --- | --- |
| FMU_CH1-4 | 1-4 | TIM1 | Yes | Yes |
| FMU_CH5-6 | 5-6 | TIM4 | Yes | No |
| FMU_CH7-8 | 7-8 | TIM5 | No | No |
| FMU_CH9 | 9 | TIM15 | No | No |

FMU_CH1-4 are on **08 PWM1**, FMU_CH5-9 on **03 PWM2 OUT**. For bi-directional DShot on FMU_CH1-4 set `SERVO_BLH_MASK` and `SERVO_BLH_BDMASK` to `15`.

## **I2C Buses**

| I2C | Connected to | Type |
| --- | --- | --- |
| I2C1 | GPS connector (GPS/compass module) | External |
| I2C2 | BMP581 | Internal |
| I2C4 | IST8310 | Internal |
