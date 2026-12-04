# Lectron Pi5 Autopilot

![Lectron Pi5 Autopilot top and bottom view](../../images/autopilot/pi5/pi5-board.png)

## **Product Description**

Lectron Pi5 Autopilot is a lightweight, cost-optimized member of the Lectron Pi5 family that pairs an STM32H753 flight management unit with a Raspberry Pi Compute Module 5. It delivers CM5 onboard computing, an M.2 Key-M slot for any PCIe AI accelerator the Raspberry Pi supports (such as Hailo or DX-M1M) and deterministic flight control on PX4 or ArduPilot, without the full footprint of the Pi5 Pro Autopilot.

| Feature | Lectron Pi5 Autopilot |
| --- | --- |
| **Power Input** | 4S - 8S LiPo & XT30 Connector |
| **Operating Temperature** | -40°C to +80°C (without CM5) |
| **Dimensions** | 59.97 × 57.97 × 10.95 mm |
| **Weight** | 27 g (without CM5 and M.2 module) |

## **Mission Computer**

| Feature | Lectron Pi5 Autopilot |
| --- | --- |
| **Mission Computer** | Raspberry Pi Compute Module 5 |
| **Storage** | eMMC & microSD |
| **PCIe** | M.2 Key-M (Hailo, SSD, DX-M1M) |
| **Interface** | CM5 FAN<br>2 × ETH (100 Mbps)<br>2 × CSI CAM |

## **Flight Management Unit**

| Feature | Lectron Pi5 Autopilot |
| --- | --- |
| **FMU Processor** | STM32H753 |
| **Software Support** | PX4<br>ArduPilot |
| **IMU** | ICM-42688-P<br>ICM-45686 |
| **Barometer** | Bosch BMP581 |
| **Magnetometer** | IST8310 |
| **Storage** | microSD & FRAM |
| **PWM Outputs** | 9 |
| **USB** | Type-C USB2.0 |
| **Interface** | RC IN<br>UART4 & I2C3, I2C2<br>GPS1, GPS2<br>CANBUS<br>TELEM1, TELEM2<br>FMU DEBUG<br>PWM1 (ESC), PWM2 |

### **RC Input**

The RC IN pin is mapped to a timer input and can be used for all ArduPilot supported unidirectional receiver protocols, such as PPM, S.BUS, DSM, iBUS, SUMD and SRXL. FPort connected to RC IN provides RC only, without telemetry. CRSF/ELRS and SRXL2 need a true bi-directional UART and cannot be used on RC IN.

See [Radio Control Systems](https://ardupilot.org/copter/docs/common-rc-systems.html) for details.

### **PWM Output**

The Lectron Pi5 Autopilot has 9 PWM outputs, which are SERVO1-9 in ArduPilot.

| Output | Timer | DShot | Bi-Directional DShot |
| --- | --- | --- | --- |
| M1 | TIM5 | Yes | Yes |
| M2 | TIM5 | Yes | Yes |
| M3 | TIM5 | Yes | Yes |
| M4 | TIM5 | Yes | Yes |
| M5 | TIM4 | Yes | No |
| M6 | TIM4 | Yes | No |
| M7 | TIM12 | No | No |
| M8 | TIM12 | No | No |
| M9 | TIM1 | No | No |

### **I2C Bus Mapping**

| ArduPilot Bus | I2C | Connected to | Type |
| --- | --- | --- | --- |
| 0 | I2C4 | IST8310 | Internal |
| 1 | I2C1 | GPS1 connector | External |
| 2 | I2C2 | BMP581, GPS2 connector, I2C2 connector | External |
| 3 | I2C3 | AT24C02D EEPROM, UART4 & I2C connector | External |

### **UART Mapping**

| Serial # | UART | Protocol | Port | Function | Notes |
| --- | --- | --- | --- | --- | --- |
| SERIAL0 | OTG1 | MAVLink2 | USB | OTG | USB Type-C |
| SERIAL1 | UART7 | MAVLink2 | TELEM1 | Telemetry port | Hardware flow control |
| SERIAL2 | UART5 | MAVLink2 | TELEM2 | Telemetry port | Hardware flow control |
| SERIAL3 | USART1 | GPS | GPS1 | GPS, Mag, Buzzer, Safety Switch, LED | Full GPS port |
| SERIAL4 | UART8 | GPS | GPS2 | GPS, Mag | GPS2 |
| SERIAL5 | USART2 | MAVLink2 | TELEM3 | Hardwired to the CM5 | Hardware flow control; no external connector |
| SERIAL6 | UART4 | None | UART4/I2C | External / I2C3 shared | Shared with I2C3 |
| SERIAL7 | USART3 | None | FMU DEBUG | FMU Debug Console | No DMA |
