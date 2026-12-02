---
hide:
  - navigation
  - toc
---

<!-- The page title (h1) lives inside the hero block, so MD041 is off here -->
<!-- pyml disable md041-->
<div class="section section--hero" markdown>

<p class="eyebrow">Lectron · Doc Center</p>

# Flight hardware, <span class="accent">documented.</span>

This documentation covers the technical specifications, pinouts, block diagrams, assembly guides, software setup and integration tutorials for Lectron's autopilots and flight hardware.

<div class="hero__actions" markdown>
[Get started :octicons-arrow-right-24:](autopilot/pi5-pro/index.md){ .md-button .md-button--primary }
[Compare products](#comparison){ .md-button }
[Contact us](https://lectrontech.com/contact-us/){ .md-button }
</div>

<div class="hero__stats">
  <a href="#autopilots"><b>3</b><span>Autopilots</span></a>
  <a href="#flight-controllers"><b>4</b><span>Flight controllers</span></a>
  <a href="#gps"><b>5</b><span>GPS modules</span></a>
  <a href="#power"><b>4</b><span>Power modules</span></a>
  <a href="#esc"><b>6</b><span>ESCs</span></a>
</div>

</div>

<div id="autopilots" class="section section--products" markdown>

<p class="section-label"><span>01</span> Autopilot</p>

<div class="grid cards product-grid" markdown>
-   :material-raspberry-pi:{ .lg .middle } **Pi5 Autopilot**

    ---

    Cost-optimized CM5 autopilot with a small and compact design.

    [:octicons-arrow-right-24: Overview](autopilot/pi5/index.md)

-   :material-raspberry-pi:{ .lg .middle } **Pi5 Pro Autopilot**

    ---

    Pixhawk V6X compatible autopilot built around the Raspberry Pi Compute Module 5.

    [:octicons-arrow-right-24: Overview](autopilot/pi5-pro/index.md)

-   :material-raspberry-pi:{ .lg .middle } **Jetson Autopilot**

    ---

    GPU-accelerated autopilot pairing NVIDIA Jetson onboard computing with real-time flight control.

    [:octicons-arrow-right-24: Overview](autopilot/jetson/index.md)

</div>

</div>

<div id="flight-controllers" class="section section--controllers" markdown>

<p class="section-label"><span>02</span> Flight Controller</p>

<div class="grid cards product-grid" markdown>

-   :material-chip:{ .lg .middle } **H7 Core**

    ---

    Pixhawk FMUv6X flight controller: FMU module on a carrier board, IO co-processor, 16 PWM outputs and Ethernet.

    [:octicons-arrow-right-24: Overview](flight-controller/h7-core/index.md)

-   :material-quadcopter:{ .lg .middle } **H7 FPV**

    ---

    Compact FPV flight controller with analog OSD and 16 MB dataflash.

    [:octicons-arrow-right-24: Overview](flight-controller/h7-fpv/index.md)

-   :material-quadcopter:{ .lg .middle } **H7 FPV Pro**

    ---

    FPV flight controller with analog OSD, barometer, CAN and connector-only wiring.

    [:octicons-arrow-right-24: Overview](flight-controller/h7-fpv-pro/index.md)

-   :material-quadcopter:{ .lg .middle } **H7 Matrix**

    ---

    Compact flight controller with 14 PWM outputs, 2 CAN buses and Ethernet.

    [:octicons-arrow-right-24: Overview](flight-controller/h7-matrix/index.md)

</div>

</div>

<div id="peripherals" class="section section--products" markdown>

<p class="section-label"><span>03</span> Peripherals</p>

### GPS Modules { #gps }

<div class="grid cards product-grid" markdown>

-   :material-satellite-variant:{ .lg .middle } **F10N GPS**

    ---

    Dual-band u-blox F10N GNSS module with compass, safety switch and buzzer.

    [:octicons-arrow-right-24: Overview](peripherals/gps/f10n.md)

-   :material-satellite-variant:{ .lg .middle } **M10Q GPS**

    ---

    Small and lightweight u-blox M10Q GNSS module with compass.

    [:octicons-arrow-right-24: Overview](peripherals/gps/m10q.md)

-   :material-satellite-variant:{ .lg .middle } **M10N GPS**

    ---

    u-blox M10N GNSS module with compass and CAN interface.

    [:octicons-arrow-right-24: Overview](peripherals/gps/m10n.md)

-   :material-satellite-variant:{ .lg .middle } **M9N GPS CAN**

    ---

    u-blox M9N GNSS module with compass and CAN interface.

    [:octicons-arrow-right-24: Overview](peripherals/gps/m9n-can.md)

-   :material-satellite-variant:{ .lg .middle } **M9N GPS**

    ---

    u-blox M9N GNSS module with compass and UART & I2C interface.

    [:octicons-arrow-right-24: Overview](peripherals/gps/m9n.md)

</div>

### Power Modules { #power }

<div class="grid cards product-grid" markdown>

-   :material-flash:{ .lg .middle } **PMD01**

    ---

    Compact BEC with solder-selectable 5V / 8V / 12V output.

    [:octicons-arrow-right-24: Overview](peripherals/power/pmd01.md)

-   :material-flash:{ .lg .middle } **PMD02**

    ---

    5.2V BEC with voltage and current telemetry over I2C.

    [:octicons-arrow-right-24: Overview](peripherals/power/pmd02.md)

-   :material-flash:{ .lg .middle } **PMD03**

    ---

    Dual output BEC with 5.2V and selectable 5V / 8V / 12V rails.

    [:octicons-arrow-right-24: Overview](peripherals/power/pmd03.md)

-   :material-flash:{ .lg .middle } **PDB-300**

    ---

    High-current power distribution board with XT90 and XT30 outputs.

    [:octicons-arrow-right-24: Overview](peripherals/power/pdb-300.md)

</div>

### Electronic Speed Controllers { #esc }

<div class="grid cards product-grid" markdown>

-   :material-fan:{ .lg .middle } **12S 100A Single ESC**

    ---

    Single ESC for 3S - 12S systems, 100A continuous.

    [:octicons-arrow-right-24: Overview](peripherals/esc/12s-100a-single.md)

-   :material-fan:{ .lg .middle } **12S 100A 4in1 ESC**

    ---

    4-in-1 ESC for 3S - 12S systems, 4 × 100A continuous.

    [:octicons-arrow-right-24: Overview](peripherals/esc/12s-100a-4in1.md)

-   :material-fan:{ .lg .middle } **8S 80A Single ESC**

    ---

    Single ESC for 3S - 8S systems, 80A continuous.

    [:octicons-arrow-right-24: Overview](peripherals/esc/8s-80a-single.md)

-   :material-fan:{ .lg .middle } **8S 80A 4in1 ESC**

    ---

    4-in-1 ESC for 3S - 8S systems, 4 × 80A continuous.

    [:octicons-arrow-right-24: Overview](peripherals/esc/8s-80a-4in1.md)

-   :material-fan:{ .lg .middle } **6S 60A Single ESC**

    ---

    Single ESC for 3S - 6S systems, 60A continuous.

    [:octicons-arrow-right-24: Overview](peripherals/esc/6s-60a-single.md)

-   :material-fan:{ .lg .middle } **6S 60A 4in1 ESC**

    ---

    4-in-1 ESC for 3S - 6S systems, 4 × 60A continuous.

    [:octicons-arrow-right-24: Overview](peripherals/esc/6s-60a-4in1.md)

</div>

</div>

<div id="comparison" class="section section--comparison" markdown>

<p class="section-label"><span>04</span> Specifications</p>

| Feature | Lectron Pi5 Autopilot | Lectron Pi5 Pro Autopilot | Lectron Jetson Autopilot |
| ------------------------- | ------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| **Mission Computer** | Raspberry Pi Compute Module 5 | Raspberry Pi Compute Module 5 | Jetson Modules (Orin, TX2 NX, Xavier NX) |
| **FMU Processor** | STM32H753 | STM32H753 | STM32H753 |
| **IO Processor** | - | STM32F103 | STM32F103 |
| **Power Input** | 3S - 12S (9V - 54V) & XT30 Connector | 3S - 6S (9V - 26V) & XT30 Connector | 3S - 12S (9V - 54V) & XT30 Connector |
| **Case** | - | Aluminum / Sensor Damping | Aluminum / Sensor Damping |
| **Camera Interface** | 2 × 22Pin CSI | 2 × 22Pin CSI | 2 × 22Pin CSI |
| **Display Outputs** | - | Mini HDMI | Mini HDMI |
| **PCIe** | HAILO, SSD, DX-M1M | HAILO, SSD, DX-M1M | NVMe SSD<br>Wi-Fi & Bluetooth |
| **IMU** | ICM-42688-P<br>ICM-45686 | ICM-42688-P<br>ICM-45686<br>Bosch BMI088 | ICM-42688-P<br>ICM-45686<br>Bosch BMI088 |
| **Barometer** | Bosch BMP581 | Bosch BMP581<br>TE MS5611 | Bosch BMP581<br>MS561101BA03-50 |
| **Magnetometer** | IST8310 | Bosch BMM350 | Bosch BMM350<br>Bosch IST8310 |
| **Storage** | CM5 eMMC & microSD<br>FMU microSD & FRAM | CM5 eMMC & microSD<br>FMU microSD & FRAM | FMU microSD & FRAM |
| **Software Support** | PX4<br>ArduPilot | PX4<br>ArduPilot | PX4<br>ArduPilot |
| **PWM Outputs** | 9 × FMU | 8 × FMU & 8 × IO | 8 × FMU & 8 × IO |
| **Ports** | CM5 GPIO Ports<br>RC IN(SBUS)<br>GPS1, GPS2<br>2 × Telem<br>2 × I2C | CM5 GPIO Ports<br>RC IN(SBUS)<br>UART Ports<br>GPS1, GPS2<br>11Pin SPI<br>2 × Telem<br>2 × I2C | Jetson GPIO Ports<br>RC IN(SBUS)<br>UART Ports<br>GPS1, GPS2<br>11Pin SPI<br>2 × Telem<br>2 × I2C |
| **Operating Temperature** | -20°C to +80°C | -40°C to +70°C | -25°C to +85°C |
| **USB** | FMU Type-C USB2.0 | FMU Type-C USB2.0<br>CM5 2 × Type-C USB3.0 & Micro USB2.0 | FMU Type-C USB3.0<br>Jetson 2 × Type-C USB3.2 |
| **CAN** | 1 × FMU | 1 × CM5<br>2 × FMU | 1 × Jetson<br>2 × FMU |
| **Dimensions** | 59.97 × 57.97 × 10.95 mm | 67.1 × 118.9 × 30.1 mm | 63.4 × 103.5 × 43.6 mm |
| **Weight** | 38 g | 162.4 g (with IMU-01, CM5 Lite and SD cards, without Hailo) | 224.4 g (without Jetson module) |
| **Ethernet** | CM5 2 × 100 Mbps (no FMU Ethernet) | FMU 100 Mbps <br>CM5 1 Gbps | 2 × 100 Mbps (onboard switch) |

| Feature | H7 Core | H7 Matrix | H7 FPV Pro | H7 FPV |
| --- | --- | --- | --- | --- |
| **FMU Processor** | STM32H753 | STM32H753 | STM32H743 | STM32H743 |
| **IO Processor** | STM32F103 | - | - | - |
| **Power Input** | 5V (2 × I2C power port) | 5V - 5.5V (1 × I2C power port) | Battery via PWM1 / POWER | Battery via PWM1 |
| **IMU** | ICM-45686<br>BMI088<br>ICM-42688-P | ICM-45686<br>ICM-42688-P | ICM-42688-P<br>LSM6DSV16BX | ICM-42688-P |
| **Barometer** | Bosch BMP581<br>TE MS5611 | Bosch BMP581 | Bosch BMP581 | - (external I2C) |
| **Magnetometer** | Bosch BMM350 | IST8310 | IST8310 | IST8310 |
| **Storage** | microSD & FRAM | microSD & FRAM | microSD | microSD & 16 MB dataflash |
| **OSD** | - | - | AT7456E analog | AT7456E analog |
| **Software Support** | PX4<br>ArduPilot | PX4<br>ArduPilot | PX4<br>ArduPilot<br>INAV<br>Betaflight | PX4<br>ArduPilot<br>INAV<br>Betaflight |
| **PWM Outputs** | 8 × FMU & 8 × IO | 14 × FMU | 9 × FMU | 9 × FMU |
| **UARTs** | 7 | 6 | 4 + RC | 4 + RC |
| **Ports** | RC IN (DSM/SBUS)<br>GPS1, GPS2<br>3 × Telem<br>SPI6<br>3 × I2C<br>AD&IO | RC IN (SBUS)<br>GPS1, GPS2<br>2 × Telem<br>2 × I2C | RC IN (SBUS)<br>GPS<br>Telem<br>Video in/out | RC IN<br>GPS<br>Telem<br>Video in/out |
| **CAN** | 2 × FMU | 2 × FMU (3 connectors) | 1 × FMU | - |
| **Ethernet** | FMU 100 Mbps | FMU 100 Mbps | - | - |
| **USB** | Type-C & JST-GH | Type-C | Type-C | Type-C |
| **Operating Temperature** | -40°C to +70°C | -25°C to +85°C | -20°C to +80°C | -20°C to +80°C |
| **Dimensions** | 83.1 × 44.6 × 27.85 mm | 40.1 × 39.5 × 18.0 mm | 35.97 × 35.97 × 8.94 mm | 35.97 × 35.97 × 7.79 mm |
| **Weight** | TBD | 35 g | 9 g | 9 g |

</div>

<div id="contact" class="section" markdown>

<p class="section-label"><span>05</span> Contact</p>

### Need help with a Lectron product?

For orders, technical support or questions this documentation does not answer, contact the Lectron team directly.

<div class="hero__actions" markdown>
[Contact us :octicons-arrow-right-24:](https://lectrontech.com/contact-us/){ .md-button .md-button--primary }
[Visit lectrontech.com](https://lectrontech.com/){ .md-button }
</div>

</div>
