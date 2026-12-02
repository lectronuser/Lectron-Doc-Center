# Lectron H7 FPV

The **Lectron H7 FPV** is a compact FPV flight controller built around the STM32H743, with an onboard analog OSD and 16 MB dataflash. It is the entry point of Lectron's FPV line; the [H7 FPV Pro](../h7-fpv-pro/index.md) adds a barometer, a second IMU and CAN.

## **Specifications**

| Feature | Value |
| --- | --- |
| **FMU Processor** | STM32H743 · Arm Cortex-M7, 480 MHz, 2 MB flash, 1 MB RAM |
| **IMU** | ICM-42688-P (SPI1) |
| **Barometer** | None onboard (external I2C on SCL4/SDA4) |
| **Magnetometer** | IST8310 (I2C1) |
| **Storage** | microSD · W25Q128JV 16 MB dataflash |
| **OSD** | AT7456E analog OSD |
| **Power** | Analog battery sensing on PWM1; 5 V, 12 V and 3.3 V outputs |
| **UARTs** | 4 (UART7, USART1, DEBUG, ESC telemetry RX) + RC input |
| **PWM Outputs** | 9 (6 DShot, 4 bi-directional DShot) |
| **I2C** | 1 external bus (SCL4/SDA4) |
| **CAN** | - |
| **USB** | Type-C |
| **Firmware** | ArduPilot, PX4, INAV, Betaflight |
| **Operating Temperature** | -20 °C to +80 °C |
| **Dimensions** | 35.97 × 35.97 × 7.79 mm |
| **Mounting** | 30.5 × 30.5 mm |
| **Weight** | 9 g |

## **UART Mapping**

| Serial | UART | Default protocol | Pads | Notes |
| --- | --- | --- | --- | --- |
| SERIAL0 | OTG1 | MAVLink2 | USB |  |
| SERIAL1 | UART7 | MAVLink2 | TX7 / RX7 | Telemetry |
| SERIAL2 | UART5 | RCIN | RX5 | RX only |
| SERIAL3 | USART1 | GPS | TX1 / RX1 |  |
| SERIAL4 | USART3 | None | DEBUG |  |
| SERIAL5 | USART2 | ESC Telemetry | PWM1 | RX only |

## **RC Input**

RC input is on the **RX5** pad (UART5 RX). It supports unidirectional serial protocols (S.BUS, DSM, iBUS, SUMD, SRXL); PPM is not supported. For CRSF/ELRS use a full UART such as TX7/RX7 and set `SERIAL2_PROTOCOL` to something other than RCIN. To use CRSF/ELRS, SRXL2 or FPort with telemetry, connect the receiver to a full UART and set `SERIALn_PROTOCOL` = `23` (RCIN). FPort needs `SERIALn_OPTIONS` = `15`, CRSF `0`, SRXL2 `4` (TX pin only). See [Radio Control Systems](https://ardupilot.org/copter/docs/common-rc-systems.html).

## **OSD**

The onboard AT7456E analog OSD is enabled with `OSD_TYPE` = 1. DisplayPort OSD can run at the same time on a spare UART (`SERIALn_PROTOCOL` = 42, `OSD_TYPE2` = 5). Connect the camera video to **CAM IN** and the VTX video input to **CAM TX**.

## **PWM Outputs**

| Output | SERVO | Timer group | DShot | Bi-dir DShot |
| --- | --- | --- | --- | --- |
| FMU_CH1-4 | 1-4 | TIM1 | Yes | Yes |
| PWM5-6 | 5-6 | TIM4 | Yes | No |
| PWM7-8 | 7-8 | TIM5 | No | No |
| PWM9 | 9 | TIM15 | No | No |

Outputs 1-4 are on the PWM1 (ESC) connector, outputs 5-9 on the PWM5-PWM9 pads. For bi-directional DShot on outputs 1-4 set `SERVO_BLH_MASK` and `SERVO_BLH_BDMASK` to `15`.

## **Battery, Barometer and Logging**

Analog battery sensing is on the VIN and I_BAT pins of **PWM1**: `BATT_MONITOR` = 4, `BATT_VOLT_PIN` = 8, `BATT_CURR_PIN` = 4, `BATT_VOLT_MULT` = 16.4, `BATT_AMP_PERVLT` = 40.0. Adjust the values to the ESC or power module used.

There is no onboard barometer: connect an external I2C barometer to **SCL4/SDA4**, otherwise altitude comes from GPS and altitude-holding modes are not reliable. Logs go to the microSD card by default; `LOG_BACKEND_TYPE` = 4 uses the dataflash, 5 both.

## **Firmware**

ArduPilot firmware is published on the [ArduPilot firmware server](https://firmware.ardupilot.org) in sub-folders labelled **Lectron-H7-FPV**. The board ships with an ArduPilot compatible bootloader, so `*.apj` files can be loaded from any ArduPilot ground station. Lectron builds are also available on the [Releases](https://github.com/lectronuser/Lectron-Doc-Center/releases) page.
