# Lectron H7 FPV Pro

![Lectron H7 FPV Pro](../../images/flight-controller/h7-fpv-pro/h7-fpv-pro.png)

The **Lectron H7 FPV Pro** is an STM32H743 FPV flight controller with an onboard analog OSD, a barometer and a CAN bus. All interfaces are on connectors, so it can be wired without soldering.

## **Specifications**

| Feature | Value |
| --- | --- |
| **FMU Processor** | STM32H743 · Arm Cortex-M7, 480 MHz, 2 MB flash, 1 MB RAM |
| **IMU** | ICM-42688-P (SPI1)<br>LSM6DSV16BX (SPI2, not yet supported by ArduPilot) |
| **Barometer** | BMP581 (I2C2) |
| **Magnetometer** | IST8310 (I2C1) |
| **Storage** | microSD |
| **OSD** | AT7456E analog OSD |
| **Power** | Analog battery sensing on PWM1; 12 V on POWER and VIDEO IN, 5 V on the other connectors |
| **UARTs** | 4 (TELEM1 with RTS/CTS, GPS, DEBUG, ESC telemetry RX) + RC input |
| **PWM Outputs** | 9 (6 DShot, 4 bi-directional DShot) |
| **I2C** | Internal only |
| **CAN** | 1 |
| **USB** | Type-C |
| **Firmware** | ArduPilot, PX4, INAV, Betaflight |
| **Operating Temperature** | -20 °C to +80 °C |
| **Dimensions** | 35.97 × 35.97 × 8.94 mm |
| **Mounting** | 30.5 × 30.5 mm |
| **Weight** | 9 g |

## **UART Mapping**

| Serial | UART | Default protocol | Port | Notes |
| --- | --- | --- | --- | --- |
| SERIAL0 | OTG1 | MAVLink2 | USB |  |
| SERIAL1 | UART7 | MAVLink2 | TELEM1 | RTS/CTS |
| SERIAL2 | UART5 | RCIN | SBUS IN | RX only |
| SERIAL3 | USART1 | GPS | GPS |  |
| SERIAL4 | USART3 | None | DEBUG |  |
| SERIAL5 | USART2 | ESC Telemetry | PWM1 | RX only |

## **RC Input**

RC input is on **03 SBUS IN** (UART5 RX). It supports unidirectional serial protocols (S.BUS, DSM, iBUS, SUMD, SRXL); PPM is not supported. For CRSF/ELRS use a full UART such as TELEM1 and set `SERIAL2_PROTOCOL` to something other than RCIN. To use CRSF/ELRS, SRXL2 or FPort with telemetry, connect the receiver to a full UART and set `SERIALn_PROTOCOL` = `23` (RCIN). FPort needs `SERIALn_OPTIONS` = `15`, CRSF `0`, SRXL2 `4` (TX pin only). See [Radio Control Systems](https://ardupilot.org/copter/docs/common-rc-systems.html).

## **OSD**

The onboard AT7456E analog OSD is enabled with `OSD_TYPE` = 1. DisplayPort OSD can run at the same time on a spare UART (`SERIALn_PROTOCOL` = 42, `OSD_TYPE2` = 5). Connect the camera to **08 VIDEO IN** and the VTX to **09 VIDEO OUT**.

## **PWM Outputs**

| Output | SERVO | Timer group | DShot | Bi-dir DShot |
| --- | --- | --- | --- | --- |
| FMU_CH1-4 | 1-4 | TIM1 | Yes | Yes |
| FMU_CH5-6 | 5-6 | TIM4 | Yes | No |
| FMU_CH7-8 | 7-8 | TIM5 | No | No |
| FMU_CH9 | 9 | TIM15 | No | No |

FMU_CH1-4 are on **07 PWM1**, FMU_CH5-9 on **02 PWM2 OUT**. For bi-directional DShot on FMU_CH1-4 set `SERVO_BLH_MASK` and `SERVO_BLH_BDMASK` to `15`.

## **Battery, Compass and CAN**

Analog battery sensing is on the VIN and I_BAT pins of **PWM1**: `BATT_MONITOR` = 4, `BATT_VOLT_PIN` = 8, `BATT_CURR_PIN` = 4, `BATT_VOLT_MULT` = 16.4, `BATT_AMP_PERVLT` = 40.0. Adjust the values to the ESC or power module used.

Both I2C buses are internal (IST8310, BMP581); the GPS connector's SCL/SDA pins are not connected. Use a DroneCAN GPS, compass or power monitor on **01 CAN**.

## **Firmware**

ArduPilot firmware is published on the [ArduPilot firmware server](https://firmware.ardupilot.org) in sub-folders labelled **Lectron-H7-FPV-Pro**. The board ships with an ArduPilot compatible bootloader, so `*.apj` files can be loaded from any ArduPilot ground station. Lectron builds are also available on the [Releases](https://github.com/lectronuser/Lectron-Doc-Center/releases) page.
