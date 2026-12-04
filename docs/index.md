---
hide:
  - navigation
  - toc
---

<!-- The page title (h1) lives inside the hero block, so MD041 is off here -->
<!-- pyml disable md041-->
<div class="section section--hero" markdown>

# Flight hardware, <span class="accent">documented.</span>

Specifications, pinouts, block diagrams, assembly guides and integration tutorials for Lectron autopilots and flight hardware.

<div class="hero__actions" markdown>
[Get started :octicons-arrow-right-24:](autopilot/pi5-pro/index.md){ .md-button .md-button--primary }
[Compare products](#comparison){ .md-button }
[Contact us](https://lectrontech.com/contact-us/){ .md-button }
</div>

</div>

<div id="flight-controller" class="section section--products" markdown>

<p class="section-label"><span>01</span> Flight Controller</p>

Standalone STM32H7 flight controllers, from Pixhawk-standard boards to compact FPV boards.

<div class="grid cards product-grid" markdown>

-   :material-chip:{ .lg .middle } **H7 Core**

    ---

    Pixhawk FMUv6X flight controller: FMU module on a carrier board, IO co-processor, 16 PWM outputs and Ethernet.

    [:octicons-arrow-right-24: Overview](flight-controller/h7-core/index.md)

-   :material-quadcopter:{ .lg .middle } **H7 Matrix**

    ---

    Compact flight controller with 14 PWM outputs, 2 CAN buses and Ethernet.

    [:octicons-arrow-right-24: Overview](flight-controller/h7-matrix/index.md)

-   :material-quadcopter:{ .lg .middle } **H7 FPV Pro**

    ---

    FPV flight controller with analog OSD, barometer, CAN and connector-only wiring.

    [:octicons-arrow-right-24: Overview](flight-controller/h7-fpv-pro/index.md)

-   :material-quadcopter:{ .lg .middle } **H7 FPV**

    ---

    Compact FPV flight controller with analog OSD and 16 MB dataflash.

    [:octicons-arrow-right-24: Overview](flight-controller/h7-fpv/index.md)

</div>

</div>

<div id="integrated-autopilot" class="section section--products" markdown>

<p class="section-label"><span>02</span> Integrated Autopilot</p>

Mission computer and STM32H7 flight controller on one board.

<div class="grid cards product-grid" markdown>

-   :material-raspberry-pi:{ .lg .middle } **Pi5 Pro Autopilot**

    ---

    Mission computer and flight controller in one system, built around the Raspberry Pi Compute Module 5.

    [:octicons-arrow-right-24: Overview](autopilot/pi5-pro/index.md)

-   :material-raspberry-pi:{ .lg .middle } **Pi5 Autopilot**

    ---

    Cost-optimized CM5 autopilot with a small and compact design.

    [:octicons-arrow-right-24: Overview](autopilot/pi5/index.md)

-   :material-raspberry-pi:{ .lg .middle } **Jetson Autopilot**

    ---

    GPU-accelerated autopilot pairing NVIDIA Jetson onboard computing with real-time flight control.

    [:octicons-arrow-right-24: Overview](autopilot/jetson/index.md)

</div>

</div>

<div id="comparison" class="section section--comparison" markdown>

<p class="section-label"><span>03</span> Specifications</p>

=== "Flight controller only"

    | Feature | H7 Core | H7 Matrix | H7 FPV Pro | H7 FPV |
    | --- | --- | --- | --- | --- |
    | **FMU Processor** | STM32H753 | STM32H753 | STM32H743 | STM32H743 |
    | **IO Processor** | STM32F103 | - | - | - |
    | **Power Input** | 5V (2 × I2C power port) | 5V - 5.5V (1 × I2C power port) | 4S - 12S LiPo (POWER / PWM1) | 4S - 12S LiPo (VIN / PWM1) |
    | **IMU** | ICM-45686<br>BMI088<br>ICM-42688-P | ICM-45686<br>ICM-42688-P | ICM-42688-P | ICM-42688-P |
    | **Barometer** | Bosch BMP581<br>TE MS5611 | Bosch BMP581 | Bosch BMP581 | - (external I2C) |
    | **Magnetometer** | Bosch BMM350 | IST8310 | IST8310 | - (external I2C) |
    | **Storage** | microSD & FRAM | microSD & FRAM | microSD | microSD & 16 MB dataflash |
    | **OSD** | - | - | AT7456E analog | AT7456E analog |
    | **Software Support** | PX4<br>ArduPilot | PX4<br>ArduPilot | PX4<br>ArduPilot<br>INAV<br>Betaflight | PX4<br>ArduPilot<br>INAV<br>Betaflight |
    | **PWM Outputs** | 8 × Main<br>8 × FMU | 14 × FMU | 9 × FMU | 9 × FMU |
    | **Interface** | DSM/SBUS RC<br>TELEM1, TELEM2, TELEM3<br>GPS1, GPS2<br>CAN1, CAN2<br>UART4, I2C3<br>SPI6<br>ETH (100 Mbps)<br>POWER A, POWER B<br>AD&IO<br>FMU DEBUG, IO DEBUG<br>PWM OUTPUTS | SBUS RC<br>TELEM1, TELEM2<br>GPS1, GPS2<br>CAN 1A, CAN 1B, CAN 2<br>UART4, I2C2<br>ETH (100 Mbps)<br>POWER IN<br>DEBUG<br>PWM OUTPUTS | SBUS IN<br>TELEM1<br>GPS<br>CAN<br>POWER<br>VIDEO IN, VIDEO OUT<br>DEBUG<br>PWM1 (ESC), PWM2 OUT | RX5 (RC)<br>TX7 / RX7 (telemetry)<br>TX1 / RX1 (GPS)<br>SCL1 / SDA1, SCL4 / SDA4<br>CAM IN, CAM TX<br>DEBUG<br>PWM1 (ESC), PWM5-PWM9 pads |
    | **USB** | Type-C & JST-GH | Type-C | Type-C | Type-C |
    | **Operating Temperature** | -25°C to +75°C (estimated) | -25°C to +75°C (estimated) | -25°C to +75°C (estimated) | -25°C to +75°C (estimated) |
    | **Dimensions** | 83.1 × 44.6 × 27.85 mm | 40.1 × 39.5 × 18.0 mm | 35.97 × 35.97 × 8.94 mm | 35.97 × 35.97 × 7.79 mm |
    | **Weight** | 110 g | 35 g | 9 g | 9 g |

=== "With mission computer"

    | Feature | Lectron Pi5 Pro Autopilot | Lectron Pi5 Autopilot | Lectron Jetson Autopilot |
    | ------------------------- | ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
    | **Mission Computer** | Raspberry Pi Compute Module 5 | Raspberry Pi Compute Module 5 | Jetson Modules (Orin, TX2 NX, Xavier NX) |
    | **FMU Processor** | STM32H753 | STM32H753 | STM32H753 |
    | **IO Processor** | STM32F103 | - | STM32F103 |
    | **Power Input** | 4S - 8S LiPo & XT30 Connector | 4S - 8S LiPo & XT30 Connector | 3S - 12S (9V - 54V) & XT30 Connector |
    | **Case** | Aluminum / Sensor Damping | - | Aluminum / Sensor Damping |
    | **Camera Interface** | 2 × 22Pin CSI | 2 × 22Pin CSI | 2 × 22Pin CSI |
    | **Display Outputs** | Mini HDMI | - | Mini HDMI |
    | **PCIe** | HAILO, SSD, DX-M1M | HAILO, SSD, DX-M1M | NVMe SSD<br>Wi-Fi & Bluetooth |
    | **IMU** | ICM-42688-P<br>ICM-45686<br>Bosch BMI088 | ICM-42688-P<br>ICM-45686 | ICM-42688-P<br>ICM-45686<br>Bosch BMI088 |
    | **Barometer** | Bosch BMP581<br>TE MS5611 | Bosch BMP581 | Bosch BMP581<br>MS561101BA03-50 |
    | **Magnetometer** | Bosch BMM350 | IST8310 | Bosch BMM350<br>Bosch IST8310 |
    | **Storage** | CM5 eMMC & microSD<br>FMU microSD & FRAM | CM5 eMMC & microSD<br>FMU microSD & FRAM | FMU microSD & FRAM |
    | **Software Support** | PX4<br>ArduPilot | PX4<br>ArduPilot | PX4<br>ArduPilot |
    | **PWM Outputs** | 8 × Main<br>8 × FMU | 9 × FMU | 8 × Main<br>8 × FMU |
    | **Ports** | CM5 GPIO Ports<br>RC IN(SBUS)<br>UART Ports<br>GPS1, GPS2<br>11Pin SPI<br>2 × Telem<br>3 × I2C | CM5 GPIO Ports<br>RC IN(SBUS)<br>GPS1, GPS2<br>2 × Telem<br>2 × I2C | Jetson GPIO Ports<br>RC IN(SBUS)<br>UART Ports<br>GPS1, GPS2<br>11Pin SPI<br>2 × Telem<br>2 × I2C |
    | **Operating Temperature** | -25°C to +75°C (estimated) | -25°C to +75°C (estimated) | -25°C to +75°C (estimated) |
    | **USB** | FMU Type-C USB2.0<br>CM5 2 × Type-C USB3.0 & Micro USB2.0 | FMU Type-C USB2.0 | FMU Type-C USB3.0<br>Jetson 2 × Type-C USB3.2 |
    | **CAN** | 1 × CM5<br>2 × FMU | 1 × FMU | 1 × Jetson<br>2 × FMU |
    | **Dimensions** | 118.9 × 67.1 × 30.1 mm | 59.97 × 57.97 × 10.95 mm | 63.4 × 103.5 × 43.6 mm |
    | **Weight** | 162.4 g (with IMU-01, CM5 Lite and SD cards, without Hailo) | 27 g (without CM5 and M.2 module) | 224.4 g (without Jetson module) |
    | **Ethernet** | FMU 100 Mbps<br>CM5 1 Gbps | CM5 2 × 100 Mbps (no FMU Ethernet) | 2 × 100 Mbps (onboard switch) |

</div>

<div id="contact" class="section" markdown>

<p class="section-label"><span>04</span> Contact</p>

### Need help with a Lectron product?

For orders, technical support or questions this documentation does not answer, contact the Lectron team directly.

<div class="hero__actions" markdown>
[Contact us :octicons-arrow-right-24:](https://lectrontech.com/contact-us/){ .md-button .md-button--primary }
[Visit lectrontech.com](https://lectrontech.com/){ .md-button }
</div>

</div>
