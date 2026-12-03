# Lectron Pi5 Pro Autopilot

![Lectron Pi5 Pro Autopilot](../../images/autopilot/pi5-pro/pi5-pro-duo.jpg)

## **Product Description**

Lectron Pi5 Pro Autopilot brings a mission computer and a flight controller together in one system. A Raspberry Pi Compute Module 5 runs high-level software such as perception, planning and companion applications, while an STM32H753 flight management unit with an STM32F103 IO co-processor runs deterministic flight control on PX4 or ArduPilot. An M.2 Key-M slot adds an AI accelerator such as Hailo or DX-M1M for onboard edge AI.

Because computing, AI acceleration and flight control share one integrated platform, integration is simpler, cabling is reduced and reliability improves. The platform is not limited to aircraft: it suits any autonomous vehicle, on land, in the air or on water, from prototyping and testing through to deployment.

| Feature | Lectron Pi5 Pro Autopilot |
| --- | --- |
| **Power Input** | 4S - 8S LiPo & XT30 Connector |
| **Overcurrent Protection** | 5 A maximum |
| **Power Monitor** | Internal voltage & external I2C current monitor |
| **Operating Temperature** | -40°C to +70°C<br>-20°C to +70°C with CM5 installed |
| **Dimensions** | 118.9 × 67.1 × 30.1 mm (case) |
| **Weight** | 162.4 g (with IMU-01, CM5 Lite and SD cards, without Hailo) |

## **Mission Computer**

| Feature | Lectron Pi5 Pro Autopilot |
| --- | --- |
| **Mission Computer** | Raspberry Pi Compute Module 5 |
| **Storage** | eMMC & microSD |
| **PCIe** | M.2 Key-M 2230 & 2242, PCIe Gen2 x1 (Hailo, SSD, DX-M1M) |
| **USB** | 2 × USB 3.0 Type-C<br>Micro USB 2.0 (host) |
| **Display Output** | Mini HDMI |
| **Cooling** | Active and passive |
| **FMU Link** | CM5 UART3 ↔ FMU USART2 (TELEM3) |
| **Interface** | CM CAN<br>CM SPI / PWM<br>CM GPIO / UART<br>CM I2C<br>CM FAN<br>CM ETH (1 Gbps)<br>2 × CSI CAM |

## **Flight Management Unit**

| Feature | Lectron Pi5 Pro Autopilot |
| --- | --- |
| **FMU Processor** | STM32H753IIK6 (Arm Cortex-M7, 480 MHz, 2 MB flash, 1 MB RAM) |
| **IO Processor** | STM32F103 (Arm Cortex-M3, 72 MHz, 64 KB SRAM) |
| **Software Support** | PX4<br>ArduPilot |
| **IMU** | ICM-42688-P<br>ICM-45686 (IMU-01)<br>Bosch BMI088 (IMU-01) |
| **Barometer** | TE MS5611<br>Bosch BMP581 (IMU-01) |
| **Magnetometer** | Bosch BMM350 (IMU-01) |
| **Storage** | microSD & FRAM |
| **PWM Outputs** | 8 × FMU<br>8 × IO |
| **USB** | Type-C USB2.0 |
| **Interface** | PPM/SBUS RC<br>TELEM1, TELEM2<br>GPS1, GPS2<br>CAN 1, CAN 2<br>UART/I2C, I2C2, PWR I2C<br>SPI<br>PX4 ETH (100 Mbps)<br>FMU DEBUG, I/O DEBUG<br>FMU PWM OUT, I/O PWM OUT |

### **RC Input**

The PPM/SBUS RC connector (5V / RC IN / NC / RC OUT / GND) is wired directly to the STM32F103 IO co-processor. RC IN can be used for all ArduPilot supported unidirectional receiver protocols (PPM, S.BUS, DSM, iBUS, SUMD, SRXL, ST24), and the protocol is auto-detected. FPort connected to RC IN provides RC only, without telemetry, and requires S.BUS output to be disabled (`BRD_SBUS_OUT` = 0). RC OUT provides an S.BUS servo output.

### **PWM Output**

| Output | Timer | DShot | Bi-Directional DShot |
| --- | --- | --- | --- |
| IO_CH 1 | TIM2 | No | No |
| IO_CH 2 | TIM2 | No | No |
| IO_CH 3 | TIM4 | No | No |
| IO_CH 4 | TIM4 | No | No |
| IO_CH 5 | TIM3 | No | No |
| IO_CH 6 | TIM3 | No | No |
| IO_CH 7 | TIM3 | No | No |
| IO_CH 8 | TIM3 | No | No |
| FMU_CH 1 | TIM5 | Yes | Yes |
| FMU_CH 2 | TIM5 | Yes | Yes |
| FMU_CH 3 | TIM5 | Yes | Yes |
| FMU_CH 4 | TIM5 | Yes | Yes |
| FMU_CH 5 | TIM4 | Yes | No |
| FMU_CH 6 | TIM4 | Yes | No |
| FMU_CH 7 | TIM12 | No | No |
| FMU_CH 8 | TIM12 | No | No |

### **Battery Monitoring**

The board defaults to an onboard INA238 I2C voltage sensor on I2C1, which measures the PWR IN (4S-8S) supply. It provides voltage sensing only; it has no shunt for current sensing. There is no analog voltage or current sensing input.

An external I2C-compatible power module providing both voltage and current sensing can be connected via the PWR I2C port (I2C2).

### **I2C Bus Mapping**

| ArduPilot Bus | I2C | Connected to | Type |
| --- | --- | --- | --- |
| 0 | I2C4 | BMP581, BMM350 (IMU-01 sensor board), 24LC64T EEPROM | Internal |
| 1 | I2C1 | INA238 (onboard), GPS1 connector | External |
| 2 | I2C2 | MS5611 (onboard), PWR I2C connector, GPS2 connector, I2C connector | External |
| 3 | I2C3 | AT24C02D EEPROM, UART/I2C connector (shared) | External |

### **UART Mapping**

| Serial # | UART | Protocol | Port | Function | Notes |
| --- | --- | --- | --- | --- | --- |
| SERIAL0 | OTG1 | MAVLink2 | USB | OTG | USB Type-C 2.0 |
| SERIAL1 | UART7 | MAVLink2 | TELEM1 | Telemetry port | Hardware flow control |
| SERIAL2 | UART5 | MAVLink2 | TELEM2 | Telemetry port | Hardware flow control |
| SERIAL3 | USART1 | GPS | GPS1 | GPS, Mag, Buzzer, Safety Switch, LED | Full GPS port |
| SERIAL4 | UART8 | GPS | GPS2 | GPS, Mag | GPS2 |
| SERIAL5 | USART2 | MAVLink2 | TELEM3 | Hardwired to CM5 UART3 | Hardware flow control; no external connector |
| SERIAL6 | UART4 | None | UART/I2C | External / I2C3 shared | Shared with I2C3 |
| SERIAL7 | USART3 | None | FMU DEBUG | FMU Debug Console | FMU (H753) debug port |
