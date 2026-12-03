# Lectron H7 FPV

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
| **RC Input** | Timer input on the RX5 pad (PPM, S.BUS, DSM, iBUS, SUMD, SRXL) |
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

| Serial | UART | Default protocol | Pads | Notes |
| --- | --- | --- | --- | --- |
| SERIAL0 | OTG1 | MAVLink2 | USB |  |
| SERIAL1 | UART7 | MAVLink2 | TX7 / RX7 | Telemetry |
| SERIAL2 | USART1 | GPS | TX1 / RX1 |  |
| SERIAL3 | USART3 | None | DEBUG |  |
| SERIAL4 | USART2 | ESC Telemetry | PWM1 | RX only |

## **RC Input**

RC input is on the **RX5** pad, which is a timer input (not a UART). It supports all unidirectional protocols: PPM, S.BUS, DSM, iBUS, SUMD and SRXL. FPort on this pad gives RC only, without telemetry; CRSF/ELRS and SRXL2 need a full UART such as TX7/RX7. To use CRSF/ELRS, SRXL2 or FPort with telemetry, connect the receiver to a full UART and set `SERIALn_PROTOCOL` = `23` (RCIN). FPort needs `SERIALn_OPTIONS` = `15`, CRSF `0`, SRXL2 `4` (TX pin only). See [Radio Control Systems](https://ardupilot.org/copter/docs/common-rc-systems.html).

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

## **Battery, Barometer, Compass and Logging**

Analog battery sensing is on the VIN and I_BAT pins of **PWM1**: `BATT_MONITOR` = 4, `BATT_VOLT_PIN` = 8, `BATT_CURR_PIN` = 4, `BATT_VOLT_MULT` = 16.4, `BATT_AMP_PERVLT` = 40.0. Adjust the values to the ESC or power module used.

There is no onboard barometer. Connect an external I2C barometer to **SCL1/SDA1** or **SCL4/SDA4** and enable its type in `BARO_PROBE_EXT` (for example 8192 for BMP581). Without one, set `EK3_SRC1_POSZ` = 3 to use GPS altitude; altitude-holding modes are not reliable then. There is no onboard compass either: use a GPS/compass module on **TX1/RX1** and **SCL1/SDA1**. Logs go to the microSD card by default; `LOG_BACKEND_TYPE` = 4 uses the dataflash, 5 both.

## **Firmware**

ArduPilot firmware is published on the [ArduPilot firmware server](https://firmware.ardupilot.org) in sub-folders labelled **Lectron-H7-FPV**. The board ships with an ArduPilot compatible bootloader, so `*.apj` files can be loaded from any ArduPilot ground station. Lectron builds are also available on the [Releases](https://github.com/lectronuser/Lectron-Doc-Center/releases) page.
