# Lectron Pi5 Pro Autopilot

![CM5 Board](../../images/autopilot/pi5-pro/board_1.png)

## **Product Description**

Lectron Pi5 Pro Autopilot is a Pixhawk V6X compatible autopilot that combines a real-time flight management unit with a Raspberry Pi Compute Module 5 on a single board. Deterministic flight control and high-level computing run side by side, so autonomy software and flight control logic share one platform.

Bringing both onto one integrated board simplifies system integration, reduces cabling and improves overall reliability, making the platform well suited to prototyping, testing and deploying autonomous aerial systems.

![CM5 Autopilot Components Overview](../../images/autopilot/pi5-pro/components_overview.png)

## **CM5 & System Support**

| Feature | Description |
|-------|---------------|
| Power Input                 | 9V - 26V (3S-6S LiPo), XT30 Connector |
| Overcurrent Protection      | 5A Maximum |
| Power Monitor               | Internal Voltage & external I2C Current Monitor |
| Supported Raspberry Modules | Compute Module 5 |
| Camera Interface            | 2 × 22-Pin, 0.5 mm pitch CSI |
| PCIe                        | M.2 Key-M 2230 & 2242 slot (PCIe Gen2 x1) |
| USB                         | 2 × USB 3.0 Type-C, Micro USB 2.0 (host) |
| Ethernet                    | 1 × 8-Pin, 1 Gbps |
| GPIO                        | 6-Pin |
| HDMI Output                 | Mini HDMI |
| I2C                         | 2 -> I2C1 / I2C3 |
| UART                        | 1 -> UART2 |
| SPI                         | CAN      -> SPI1_CS0 |
|                             | External -> SPI1_CS1 |
|                             | BMI270   -> (SPI1_CS2) |
| FMU ↔ CM5 Communication     | FMU USART2 (TELEM3) ↔ UART3 (CM5) |
| Cooling                     | Active and Passive |

## **FMU System Support**

| Feature | Description |
|-------|---------------|
| Supported Firmware   | ArduPilot, PX4 |
| Power Regulation     | 5V rail, shared 5V bus with CM5 (no separate regulation) |
| Power Distribution   | Onboard regulated |
| FMU Processor        | STM32H753IIK6 (32-bit Arm® Cortex®-M7, 480MHz, 2MB flash memory, 1MB RAM) |
| IO Processor         | STM32F103 (32 Bit Arm® Cortex®-M3, 72MHz, 64KB SRAM) |
| FMU Status LEDs          | 3x LEDs (Red, Green, Blue) |
| IO Status LEDs          | 3x LEDs (Blue, Amber, Green) |
| Cooling              | No active cooling |
| Operating Temperature | -40 °C to +70 °C |
| Weight               | 162.4 g (with IMU-01, CM5 Lite and SD cards, without Hailo) |
| TELEM                | TELEM1 (UART7) |
|                      | TELEM2 (UART5) |
| GPS                  | Full 10-pin JST-GH (UART1, I2C1, 5V Out) |
|                      | Basic 6-pin JST-GH (UART8, I2C2, 5V Out) |
| USB                  | USB Type-C 5V |
| SD Card              | MicroSD SDMMC interface |
| CAN                  | 2 |
| I2C                  | I2C1 (GPS1) / I2C2 (GPS2, I2C, PWR I2C) / I2C3 (UART/I2C) |
| UART                 |  UART4 |
| External SPI         | 11-pin JST-GH (SPI6, 2x CS, 2x DRDY, RESET) |
| RC / SBUS            | PPM, S.BUS (5-pin JST-GH) |
| PWM Outputs          | 8 Channels FMU + 8 Channels IO (10-pin JST-GH) |
| Ethernet             | 4-pin JST-GH (LAN8742AI PHY) |
| FMU/IO Debug Interface | SWD (10-pin JST-SH)  |
| CM5 Link          | UART or Ethernet |
| FMU Onboard Sensors  | IMU: ICM-42688-P (SPI1), Barometer: MS5611 (I2C2), FRAM: FM25V02A (SPI5), EEPROM: AT24C02D (I2C3), Power monitor: INA238 (I2C1) |
| Sensor Board (Lectron IMU-01) | IMU1: ICM-45686 (SPI2), IMU2: BMI088 (SPI3), Barometer: BMP581 (I2C4), Magnetometer: BMM350 (I2C4), EEPROM: 24LC64T, 1 W heater |

![CM5 Custom Board](../../images/autopilot/pi5-pro/board_2.png)
