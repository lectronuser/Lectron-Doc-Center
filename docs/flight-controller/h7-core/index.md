# Lectron H7 Core

![Lectron H7 Core](../../images/flight-controller/h7-core/h7-core.png)

The **Lectron H7 Core** is a flight controller that follows the Pixhawk FMUv6X standard: an STM32H753 FMU module plugs into a carrier board through the Pixhawk Autopilot Bus (PAB) connector. The FMU module carries triple redundant IMUs, two barometers, a magnetometer, IMU heating, FRAM and the Ethernet PHY. An STM32F103 IO co-processor on the carrier board handles RC input and the M1-M8 PWM outputs.

![H7 Core FMU module and PAB connector](../../images/flight-controller/h7-core/h7-core-module.png)

## **Specifications**

| Feature | Value |
| --- | --- |
| **FMU Processor** | STM32H753 · Arm Cortex-M7, 480 MHz, 2 MB flash, 1 MB RAM |
| **IO Processor** | STM32F103 · Arm Cortex-M3, 72 MHz |
| **Architecture** | Pixhawk FMUv6X: FMU module on a carrier board (PAB connector) |
| **IMU** | ICM-45686 (SPI2)<br>BMI088 (SPI3)<br>ICM-42688-P (SPI1) |
| **Barometer** | BMP581 (I2C4)<br>MS5611 (I2C2) |
| **Magnetometer** | BMM350 (I2C4) |
| **IMU Heater** | Yes, `BRD_HEAT_TARG` (default 45 °C) |
| **Storage** | FM25V02A FRAM · 2 × 24LC64 EEPROM · microSD |
| **Power Input** | 5 V on POWER A and POWER B (I2C power modules) |
| **5 V Peripheral Output** | 1.5 A total |
| **UARTs** | 7 (TELEM1-3, GPS1, GPS2, UART4, FMU DEBUG) |
| **PWM Outputs** | 16: M1-M8 (IOMCU, PWM) · A1-A8 (FMU, A1-A6 DShot, A1-A4 bi-directional) |
| **RC** | DSM / S.BUS input and S.BUS output (IOMCU) |
| **I2C** | 3 external buses |
| **CAN** | 2 |
| **SPI** | SPI6 with 2 chip selects |
| **Ethernet** | 10/100 Mbps (LAN8742A) |
| **USB** | Type-C and JST-GH |
| **Firmware** | ArduPilot, PX4 |
| **Operating Temperature** | -40 °C to +70 °C |
| **Dimensions** | 83.1 × 44.6 × 27.85 mm |
| **Mounting** | 4 × M2, 54.0 × 26.0 mm |
| **Weight** | To be confirmed |

## **UART Mapping**

| Serial | UART | Default protocol | Port | Notes |
| --- | --- | --- | --- | --- |
| SERIAL0 | OTG1 | MAVLink2 | USB | Type-C and JST-GH USB |
| SERIAL1 | UART7 | MAVLink2 | TELEM1 | RTS/CTS |
| SERIAL2 | UART5 | MAVLink2 | TELEM2 | RTS/CTS |
| SERIAL3 | USART1 | GPS | GPS1 | Safety switch, LED, buzzer |
| SERIAL4 | UART8 | GPS | GPS2 |  |
| SERIAL5 | USART2 | None | TELEM3 | RTS/CTS |
| SERIAL6 | UART4 | None | UART4 | Shares the connector with I2C3 |
| SERIAL7 | USART3 | None | FMU DEBUG | No DMA |

USART6 is the internal FMU ↔ IOMCU link and is not available as a serial port.

## **RC Input**

**13 DSM/SBUS RC** is connected to the IO co-processor and accepts all unidirectional protocols (PPM, S.BUS, DSM). The 3V3 pin powers Spektrum DSM satellites; RC OUT is an S.BUS output enabled with `BRD_SBUS_OUT`. To use CRSF/ELRS, SRXL2 or FPort with telemetry, connect the receiver to a full UART and set `SERIALn_PROTOCOL` = `23` (RCIN). FPort needs `SERIALn_OPTIONS` = `15`, CRSF `0`, SRXL2 `4` (TX pin only). See [Radio Control Systems](https://ardupilot.org/copter/docs/common-rc-systems.html).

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

## **Power and Battery Monitoring**

There is no onboard voltage or current sensor. Connect I2C digital power modules to **17 POWER A** (I2C1) and **18 POWER B** (I2C2). For an INA2xx module on POWER A: `BATT_MONITOR` = 21, `BATT_I2C_BUS` = 1, `BATT_I2C_ADDR` = 0; on POWER B use `BATT2_*` with bus 2.

## **I2C Buses**

| Bus | I2C | Connected to | Type |
| --- | --- | --- | --- |
| 0 | I2C4 | BMP581, BMM350, 24LC64 (FMU module) | Internal |
| 1 | I2C1 | GPS1, POWER A | External |
| 2 | I2C2 | MS5611, GPS2, POWER B | External |
| 3 | I2C3 | I2C3, UART4, 24LC64 (carrier) | External |

## **Ethernet**

**16 ETH** is a 10/100 Mbps port (LAN8742A PHY). Networking is disabled by default. Set `NET_ENABLE` = 1 and reboot; DHCP is on by default (`NET_DHCP` = 0 for a static address with `NET_IPADDR0-3`, `NET_NETMASK`, `NET_GWADDR0-3`). For MAVLink over UDP: `NET_P1_TYPE` = 1, `NET_P1_PROTOCOL` = 2, `NET_P1_IP0-3` = GCS address, `NET_P1_PORT` = 14550. See [Ethernet/Networking](https://ardupilot.org/copter/docs/common-network.html).

## **GPIOs and Analog Inputs**

GPIO numbers: A1-A8 = 50-57, FMU_CAP1 = 58, NFC_GPIO = 60, M1-M8 = 101-108. nARMED is driven low while armed. Analog inputs on **15 AD&IO**: ADC pin 12 (up to 6.6 V) and ADC pin 13 (up to 3.3 V).

## **Firmware**

ArduPilot firmware is published on the [ArduPilot firmware server](https://firmware.ardupilot.org) in sub-folders labelled **Lectron-H7-Core**. The board ships with an ArduPilot compatible bootloader, so `*.apj` files can be loaded from any ArduPilot ground station. Lectron builds are also available on the [Releases](https://github.com/lectronuser/Lectron-Doc-Center/releases) page.
