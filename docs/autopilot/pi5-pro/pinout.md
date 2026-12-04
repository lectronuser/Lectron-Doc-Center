# Pinout

This page describes every external connector on the **Lectron Pi5 Pro Autopilot** baseboard: where it is, its connector type, pin assignment and signal levels. Ports are numbered as in the views below; each number has a matching pinout.

Click a numbered port in the views or one of the buttons below. Pin 1 is drawn as a square; hover a table row to highlight that pin on the connector.

!!! note "Pin 1 Identification"
    <div class="pin-id" markdown>

    On every connector, **Pin 1** is the first row of the table and the square in the connector strip. Use the image to locate Pin 1 on the physical JST GH connector before wiring.

    ![JST GH Connector Pin Identification](../../images/autopilot/common/jst_gh_pin1.png){ width="420" }

    </div>

<div class="pin-explorer" markdown>

<div class="pin-views pin-views--single pin-views--drawn pin-views--case">
<figure class="is-wide">
<svg class="bp-svg bp-svg--case" viewBox="-6 -34 1128 1560" role="img" aria-label="Pi5 Pro Autopilot: top view with the front, back and both sides unfolded around it" xmlns="http://www.w3.org/2000/svg">
<rect class="bp-case" x="300.0" y="285.0" width="515.0" height="912.0" rx="16"/>
<rect class="bp-case-raised" x="300.0" y="285.0" width="515.0" height="370.0" rx="16"/>
<rect class="bp-fin" x="310.0" y="292.0" width="8.0" height="110.0" rx="3"/>
<rect class="bp-fin" x="329.3" y="292.0" width="8.0" height="110.0" rx="3"/>
<rect class="bp-fin" x="348.6" y="292.0" width="8.0" height="110.0" rx="3"/>
<rect class="bp-fin" x="367.9" y="292.0" width="8.0" height="110.0" rx="3"/>
<rect class="bp-fin" x="387.2" y="292.0" width="8.0" height="110.0" rx="3"/>
<rect class="bp-fin" x="406.5" y="292.0" width="8.0" height="110.0" rx="3"/>
<rect class="bp-fin" x="425.8" y="292.0" width="8.0" height="110.0" rx="3"/>
<rect class="bp-fin" x="445.1" y="292.0" width="8.0" height="110.0" rx="3"/>
<rect class="bp-fin" x="464.4" y="292.0" width="8.0" height="110.0" rx="3"/>
<rect class="bp-fin" x="483.7" y="292.0" width="8.0" height="110.0" rx="3"/>
<rect class="bp-fin" x="503.0" y="292.0" width="8.0" height="110.0" rx="3"/>
<rect class="bp-fin" x="522.3" y="292.0" width="8.0" height="110.0" rx="3"/>
<rect class="bp-fin" x="541.6" y="292.0" width="8.0" height="110.0" rx="3"/>
<rect class="bp-fin" x="560.9" y="292.0" width="8.0" height="110.0" rx="3"/>
<rect class="bp-fin" x="580.2" y="292.0" width="8.0" height="110.0" rx="3"/>
<rect class="bp-fin" x="599.5" y="292.0" width="8.0" height="110.0" rx="3"/>
<rect class="bp-fin" x="618.8" y="292.0" width="8.0" height="110.0" rx="3"/>
<rect class="bp-fin" x="638.1" y="292.0" width="8.0" height="110.0" rx="3"/>
<rect class="bp-fin" x="657.4" y="292.0" width="8.0" height="110.0" rx="3"/>
<rect class="bp-fin" x="676.7" y="292.0" width="8.0" height="110.0" rx="3"/>
<rect class="bp-fin" x="696.0" y="292.0" width="8.0" height="110.0" rx="3"/>
<rect class="bp-fin" x="715.3" y="292.0" width="8.0" height="110.0" rx="3"/>
<rect class="bp-fin" x="734.6" y="292.0" width="8.0" height="110.0" rx="3"/>
<rect class="bp-fin" x="753.9" y="292.0" width="8.0" height="110.0" rx="3"/>
<rect class="bp-fin" x="773.2" y="292.0" width="8.0" height="110.0" rx="3"/>
<rect class="bp-fin" x="792.5" y="292.0" width="8.0" height="110.0" rx="3"/>
<path class="bp-step" d="M300 406H815"/>
<rect class="bp-fin" x="306.0" y="420.0" width="264.0" height="9.0" rx="4"/>
<rect class="bp-fin" x="306.0" y="443.5" width="264.0" height="9.0" rx="4"/>
<rect class="bp-fin" x="306.0" y="467.0" width="264.0" height="9.0" rx="4"/>
<rect class="bp-fin" x="306.0" y="490.5" width="264.0" height="9.0" rx="4"/>
<rect class="bp-fin" x="306.0" y="514.0" width="264.0" height="9.0" rx="4"/>
<rect class="bp-fin" x="306.0" y="537.5" width="264.0" height="9.0" rx="4"/>
<rect class="bp-fin" x="306.0" y="561.0" width="264.0" height="9.0" rx="4"/>
<rect class="bp-fin" x="306.0" y="584.5" width="264.0" height="9.0" rx="4"/>
<rect class="bp-fin" x="306.0" y="608.0" width="264.0" height="9.0" rx="4"/>
<rect class="bp-fin" x="306.0" y="631.5" width="264.0" height="9.0" rx="4"/>
<a class="pin-conn" href="#conn-13" data-conn="13" aria-label="13 FAN"><title>13 · FAN</title><rect class="bp-fan" x="583.0" y="420.0" width="229.0" height="230.0" rx="6"/><circle class="bp-fan-hub" cx="692" cy="535" r="74"/><circle class="bp-fan" cx="692" cy="535" r="56"/><circle class="bp-screw" cx="612" cy="432" r="11"/><path class="bp-screw-x" d="M605.4 432H618.6M612 425.4V438.6"/><circle class="bp-screw" cx="790" cy="438" r="11"/><path class="bp-screw-x" d="M783.4 438H796.6M790 431.4V444.6"/><circle class="bp-screw" cx="790" cy="630" r="11"/><path class="bp-screw-x" d="M783.4 630H796.6M790 623.4V636.6"/><g class="bp-badge"><circle cx="692.0" cy="535.0" r="15"/><text x="692.0" y="541.5" text-anchor="middle">13</text></g></a>
<circle class="bp-screw" cx="372" cy="362" r="12"/><path class="bp-screw-x" d="M364.8 362H379.2M372 354.8V369.2"/>
<circle class="bp-screw" cx="740" cy="362" r="12"/><path class="bp-screw-x" d="M732.8 362H747.2M740 354.8V369.2"/>
<circle class="bp-screw" cx="372" cy="615" r="12"/><path class="bp-screw-x" d="M364.8 615H379.2M372 607.8V622.2"/>
<path class="bp-step" d="M300 657H815"/><path class="bp-step" d="M300 910H815"/>
<text class="bp-logo" x="352" y="782" text-anchor="middle" style="font-size:19px" transform="rotate(90 352 782)">PI5 PRO AUTOPILOT</text>
<a class="pin-conn" href="#conn-14" data-conn="14" aria-label="14 SENSOR BOARD"><title>14 · SENSOR BOARD</title><path class="bp-cover" d="M400 690 h40 v-25 h230 v25 h40 v45 h-40 v90 h40 v45 h-40 v25 h-230 v-25 h-40 v-45 h40 v-90 h-40 Z"/><path class="bp-arrow" d="M557 694 L573 728 L541 728 Z"/><text class="bp-logo" x="557" y="830" text-anchor="middle">LECTRON</text><circle class="bp-screw" cx="420" cy="712" r="11"/><path class="bp-screw-x" d="M413.4 712H426.6M420 705.4V718.6"/><circle class="bp-screw" cx="692" cy="712" r="11"/><path class="bp-screw-x" d="M685.4 712H698.6M692 705.4V718.6"/><circle class="bp-screw" cx="420" cy="850" r="11"/><path class="bp-screw-x" d="M413.4 850H426.6M420 843.4V856.6"/><circle class="bp-screw" cx="692" cy="850" r="11"/><path class="bp-screw-x" d="M685.4 850H698.6M692 843.4V856.6"/><g class="bp-badge"><circle cx="557.0" cy="771.0" r="15"/><text x="557.0" y="777.5" text-anchor="middle">14</text></g></a>
<a class="pin-conn" href="#conn-15" data-conn="15" aria-label="15 CM SWITCH"><title>15 · CM SWITCH</title><rect class="bp-dark" x="745.0" y="880.0" width="47.0" height="95.0" rx="3"/><rect class="bp-pin bp-pin--power" data-pin="1" x="752" y="886.0" width="33" height="8" rx="1"/><rect class="bp-pin bp-pin--switch" data-pin="2" x="752" y="897.2" width="33" height="8" rx="1"/><rect class="bp-pin bp-pin--switch" data-pin="3" x="752" y="908.4" width="33" height="8" rx="1"/><rect class="bp-pin bp-pin--switch" data-pin="4" x="752" y="919.6" width="33" height="8" rx="1"/><rect class="bp-pin bp-pin--switch" data-pin="5" x="752" y="930.8" width="33" height="8" rx="1"/><rect class="bp-pin bp-pin--switch" data-pin="6" x="752" y="942.0" width="33" height="8" rx="1"/><rect class="bp-pin bp-pin--switch" data-pin="7" x="752" y="953.2" width="33" height="8" rx="1"/><rect class="bp-pin bp-pin--switch" data-pin="8" x="752" y="964.4" width="33" height="8" rx="1"/><g class="bp-badge"><circle cx="765.0" cy="858.0" r="15"/><text x="765.0" y="864.5" text-anchor="middle">15</text></g></a>
<a class="pin-conn" href="#conn-16" data-conn="16" aria-label="16 TELEM1"><title>16 · TELEM1</title><rect class="bp-housing" x="337.0" y="978.0" width="93.0" height="40.0" rx="3"/><rect class="bp-pin bp-pin--power" data-pin="1" x="340.5" y="994.5" width="7" height="7" rx="1"/><circle class="bp-pin bp-pin--uart" data-pin="2" cx="359.8" cy="998.0" r="3.5"/><circle class="bp-pin bp-pin--uart" data-pin="3" cx="375.6" cy="998.0" r="3.5"/><circle class="bp-pin bp-pin--uart" data-pin="4" cx="391.4" cy="998.0" r="3.5"/><circle class="bp-pin bp-pin--uart" data-pin="5" cx="407.2" cy="998.0" r="3.5"/><circle class="bp-pin bp-pin--gnd" data-pin="6" cx="423.0" cy="998.0" r="3.5"/><g class="bp-badge"><circle cx="383.5" cy="955.0" r="15"/><text x="383.5" y="961.5" text-anchor="middle">16</text></g></a>
<a class="pin-conn" href="#conn-17" data-conn="17" aria-label="17 TELEM2"><title>17 · TELEM2</title><rect class="bp-housing" x="452.0" y="978.0" width="93.0" height="40.0" rx="3"/><rect class="bp-pin bp-pin--power" data-pin="1" x="455.5" y="994.5" width="7" height="7" rx="1"/><circle class="bp-pin bp-pin--uart" data-pin="2" cx="474.8" cy="998.0" r="3.5"/><circle class="bp-pin bp-pin--uart" data-pin="3" cx="490.6" cy="998.0" r="3.5"/><circle class="bp-pin bp-pin--uart" data-pin="4" cx="506.4" cy="998.0" r="3.5"/><circle class="bp-pin bp-pin--uart" data-pin="5" cx="522.2" cy="998.0" r="3.5"/><circle class="bp-pin bp-pin--gnd" data-pin="6" cx="538.0" cy="998.0" r="3.5"/><g class="bp-badge"><circle cx="498.5" cy="955.0" r="15"/><text x="498.5" y="961.5" text-anchor="middle">17</text></g></a>
<a class="pin-conn" href="#conn-18" data-conn="18" aria-label="18 UART/I2C"><title>18 · UART/I2C</title><rect class="bp-housing" x="568.0" y="978.0" width="92.0" height="40.0" rx="3"/><rect class="bp-pin bp-pin--power" data-pin="1" x="571.5" y="994.5" width="7" height="7" rx="1"/><circle class="bp-pin bp-pin--uart" data-pin="2" cx="590.6" cy="998.0" r="3.5"/><circle class="bp-pin bp-pin--uart" data-pin="3" cx="606.2" cy="998.0" r="3.5"/><circle class="bp-pin bp-pin--i2c" data-pin="4" cx="621.8" cy="998.0" r="3.5"/><circle class="bp-pin bp-pin--i2c" data-pin="5" cx="637.4" cy="998.0" r="3.5"/><circle class="bp-pin bp-pin--gnd" data-pin="6" cx="653.0" cy="998.0" r="3.5"/><g class="bp-badge"><circle cx="614.0" cy="955.0" r="15"/><text x="614.0" y="961.5" text-anchor="middle">18</text></g></a>
<a class="pin-conn" href="#conn-19" data-conn="19" aria-label="19 GPS2"><title>19 · GPS2</title><rect class="bp-housing" x="684.0" y="978.0" width="91.0" height="40.0" rx="3"/><rect class="bp-pin bp-pin--power" data-pin="1" x="687.5" y="994.5" width="7" height="7" rx="1"/><circle class="bp-pin bp-pin--uart" data-pin="2" cx="706.4" cy="998.0" r="3.5"/><circle class="bp-pin bp-pin--uart" data-pin="3" cx="721.8" cy="998.0" r="3.5"/><circle class="bp-pin bp-pin--i2c" data-pin="4" cx="737.2" cy="998.0" r="3.5"/><circle class="bp-pin bp-pin--i2c" data-pin="5" cx="752.6" cy="998.0" r="3.5"/><circle class="bp-pin bp-pin--gnd" data-pin="6" cx="768.0" cy="998.0" r="3.5"/><g class="bp-badge"><circle cx="729.5" cy="955.0" r="15"/><text x="729.5" y="961.5" text-anchor="middle">19</text></g></a>
<a class="pin-conn" href="#conn-20" data-conn="20" aria-label="20 I2C2"><title>20 · I2C2</title><rect class="bp-housing" x="316.0" y="1058.0" width="76.0" height="38.0" rx="3"/><rect class="bp-pin bp-pin--power" data-pin="1" x="319.5" y="1073.5" width="7" height="7" rx="1"/><circle class="bp-pin bp-pin--i2c" data-pin="2" cx="343.7" cy="1077.0" r="3.5"/><circle class="bp-pin bp-pin--i2c" data-pin="3" cx="364.3" cy="1077.0" r="3.5"/><circle class="bp-pin bp-pin--gnd" data-pin="4" cx="385.0" cy="1077.0" r="3.5"/><g class="bp-badge"><circle cx="354.0" cy="1114.0" r="15"/><text x="354.0" y="1120.5" text-anchor="middle">20</text></g></a>
<a class="pin-conn" href="#conn-21" data-conn="21" aria-label="21 CAN 1"><title>21 · CAN 1</title><rect class="bp-housing" x="448.0" y="1058.0" width="74.0" height="38.0" rx="3"/><rect class="bp-pin bp-pin--power" data-pin="1" x="451.5" y="1073.5" width="7" height="7" rx="1"/><circle class="bp-pin bp-pin--can" data-pin="2" cx="475.0" cy="1077.0" r="3.5"/><circle class="bp-pin bp-pin--can" data-pin="3" cx="495.0" cy="1077.0" r="3.5"/><circle class="bp-pin bp-pin--gnd" data-pin="4" cx="515.0" cy="1077.0" r="3.5"/><g class="bp-badge"><circle cx="485.0" cy="1114.0" r="15"/><text x="485.0" y="1120.5" text-anchor="middle">21</text></g></a>
<a class="pin-conn" href="#conn-22" data-conn="22" aria-label="22 GPS1"><title>22 · GPS1</title><rect class="bp-housing" x="527.0" y="1058.0" width="130.0" height="38.0" rx="3"/><rect class="bp-pin bp-pin--power" data-pin="1" x="530.5" y="1073.5" width="7" height="7" rx="1"/><circle class="bp-pin bp-pin--uart" data-pin="2" cx="546.9" cy="1077.0" r="3.5"/><circle class="bp-pin bp-pin--uart" data-pin="3" cx="559.8" cy="1077.0" r="3.5"/><circle class="bp-pin bp-pin--i2c" data-pin="4" cx="572.7" cy="1077.0" r="3.5"/><circle class="bp-pin bp-pin--i2c" data-pin="5" cx="585.6" cy="1077.0" r="3.5"/><circle class="bp-pin bp-pin--gpio" data-pin="6" cx="598.4" cy="1077.0" r="3.5"/><circle class="bp-pin bp-pin--gpio" data-pin="7" cx="611.3" cy="1077.0" r="3.5"/><circle class="bp-pin bp-pin--power" data-pin="8" cx="624.2" cy="1077.0" r="3.5"/><circle class="bp-pin bp-pin--gpio" data-pin="9" cx="637.1" cy="1077.0" r="3.5"/><circle class="bp-pin bp-pin--gnd" data-pin="10" cx="650.0" cy="1077.0" r="3.5"/><g class="bp-badge"><circle cx="592.0" cy="1114.0" r="15"/><text x="592.0" y="1120.5" text-anchor="middle">22</text></g></a>
<a class="pin-conn" href="#conn-23" data-conn="23" aria-label="23 PPM/SBUS RC"><title>23 · PPM/SBUS RC</title><rect class="bp-housing" x="720.0" y="1058.0" width="80.0" height="38.0" rx="3"/><rect class="bp-pin bp-pin--power" data-pin="1" x="723.5" y="1073.5" width="7" height="7" rx="1"/><circle class="bp-pin bp-pin--rc" data-pin="2" cx="743.5" cy="1077.0" r="3.5"/><circle class="bp-pin bp-pin--nc" data-pin="3" cx="760.0" cy="1077.0" r="3.5"/><circle class="bp-pin bp-pin--rc" data-pin="4" cx="776.5" cy="1077.0" r="3.5"/><circle class="bp-pin bp-pin--gnd" data-pin="5" cx="793.0" cy="1077.0" r="3.5"/><g class="bp-badge"><circle cx="760.0" cy="1114.0" r="15"/><text x="760.0" y="1120.5" text-anchor="middle">23</text></g></a>
<circle class="bp-screw" cx="423" cy="1078" r="11"/><path class="bp-screw-x" d="M416.4 1078H429.6M423 1071.4V1084.6"/>
<circle class="bp-screw" cx="690" cy="1078" r="11"/><path class="bp-screw-x" d="M683.4 1078H696.6M690 1071.4V1084.6"/>
<a class="pin-conn" href="#conn-24" data-conn="24" aria-label="24 SPI"><title>24 · SPI</title><rect class="bp-housing" x="322.0" y="1130.0" width="140.0" height="38.0" rx="3"/><rect class="bp-pin bp-pin--power" data-pin="1" x="325.5" y="1145.5" width="7" height="7" rx="1"/><circle class="bp-pin bp-pin--spi" data-pin="2" cx="341.6" cy="1149.0" r="3.5"/><circle class="bp-pin bp-pin--spi" data-pin="3" cx="354.2" cy="1149.0" r="3.5"/><circle class="bp-pin bp-pin--spi" data-pin="4" cx="366.8" cy="1149.0" r="3.5"/><circle class="bp-pin bp-pin--spi" data-pin="5" cx="379.4" cy="1149.0" r="3.5"/><circle class="bp-pin bp-pin--spi" data-pin="6" cx="392.0" cy="1149.0" r="3.5"/><circle class="bp-pin bp-pin--spi" data-pin="7" cx="404.6" cy="1149.0" r="3.5"/><circle class="bp-pin bp-pin--spi" data-pin="8" cx="417.2" cy="1149.0" r="3.5"/><circle class="bp-pin bp-pin--spi" data-pin="9" cx="429.8" cy="1149.0" r="3.5"/><circle class="bp-pin bp-pin--spi" data-pin="10" cx="442.4" cy="1149.0" r="3.5"/><circle class="bp-pin bp-pin--gnd" data-pin="11" cx="455.0" cy="1149.0" r="3.5"/><g class="bp-badge"><circle cx="392.0" cy="1184.0" r="15"/><text x="392.0" y="1190.5" text-anchor="middle">24</text></g></a>
<a class="pin-conn" href="#conn-25" data-conn="25" aria-label="25 I/O PWM OUT"><title>25 · I/O PWM OUT</title><rect class="bp-housing" x="492.0" y="1130.0" width="130.0" height="38.0" rx="3"/><rect class="bp-pin bp-pin--power" data-pin="1" x="495.5" y="1145.5" width="7" height="7" rx="1"/><circle class="bp-pin bp-pin--pwm" data-pin="2" cx="511.9" cy="1149.0" r="3.5"/><circle class="bp-pin bp-pin--pwm" data-pin="3" cx="524.8" cy="1149.0" r="3.5"/><circle class="bp-pin bp-pin--pwm" data-pin="4" cx="537.7" cy="1149.0" r="3.5"/><circle class="bp-pin bp-pin--pwm" data-pin="5" cx="550.6" cy="1149.0" r="3.5"/><circle class="bp-pin bp-pin--pwm" data-pin="6" cx="563.4" cy="1149.0" r="3.5"/><circle class="bp-pin bp-pin--pwm" data-pin="7" cx="576.3" cy="1149.0" r="3.5"/><circle class="bp-pin bp-pin--pwm" data-pin="8" cx="589.2" cy="1149.0" r="3.5"/><circle class="bp-pin bp-pin--pwm" data-pin="9" cx="602.1" cy="1149.0" r="3.5"/><circle class="bp-pin bp-pin--gnd" data-pin="10" cx="615.0" cy="1149.0" r="3.5"/><g class="bp-badge"><circle cx="557.0" cy="1184.0" r="15"/><text x="557.0" y="1190.5" text-anchor="middle">25</text></g></a>
<a class="pin-conn" href="#conn-26" data-conn="26" aria-label="26 FMU PWM OUT"><title>26 · FMU PWM OUT</title><rect class="bp-housing" x="657.0" y="1130.0" width="130.0" height="38.0" rx="3"/><rect class="bp-pin bp-pin--power" data-pin="1" x="660.5" y="1145.5" width="7" height="7" rx="1"/><circle class="bp-pin bp-pin--pwm" data-pin="2" cx="676.9" cy="1149.0" r="3.5"/><circle class="bp-pin bp-pin--pwm" data-pin="3" cx="689.8" cy="1149.0" r="3.5"/><circle class="bp-pin bp-pin--pwm" data-pin="4" cx="702.7" cy="1149.0" r="3.5"/><circle class="bp-pin bp-pin--pwm" data-pin="5" cx="715.6" cy="1149.0" r="3.5"/><circle class="bp-pin bp-pin--pwm" data-pin="6" cx="728.4" cy="1149.0" r="3.5"/><circle class="bp-pin bp-pin--pwm" data-pin="7" cx="741.3" cy="1149.0" r="3.5"/><circle class="bp-pin bp-pin--pwm" data-pin="8" cx="754.2" cy="1149.0" r="3.5"/><circle class="bp-pin bp-pin--pwm" data-pin="9" cx="767.1" cy="1149.0" r="3.5"/><circle class="bp-pin bp-pin--gnd" data-pin="10" cx="780.0" cy="1149.0" r="3.5"/><g class="bp-badge"><circle cx="722.0" cy="1184.0" r="15"/><text x="722.0" y="1190.5" text-anchor="middle">26</text></g></a>
<path class="bp-case" d="M3 285 H180 L210 314 V660 H233 V888 L224 898 H107 V1197 H3 Z"/>
<rect class="bp-fin" x="152.0" y="415.0" width="54.0" height="13.0" rx="3"/>
<rect class="bp-fin" x="152.0" y="439.0" width="54.0" height="13.0" rx="3"/>
<rect class="bp-fin" x="152.0" y="463.0" width="54.0" height="13.0" rx="3"/>
<rect class="bp-fin" x="152.0" y="487.0" width="54.0" height="13.0" rx="3"/>
<rect class="bp-fin" x="152.0" y="511.0" width="54.0" height="13.0" rx="3"/>
<rect class="bp-fin" x="152.0" y="535.0" width="54.0" height="13.0" rx="3"/>
<rect class="bp-fin" x="152.0" y="559.0" width="54.0" height="13.0" rx="3"/>
<rect class="bp-fin" x="152.0" y="583.0" width="54.0" height="13.0" rx="3"/>
<rect class="bp-fin" x="152.0" y="607.0" width="54.0" height="13.0" rx="3"/>
<rect class="bp-fin" x="152.0" y="631.0" width="54.0" height="13.0" rx="3"/>
<rect class="bp-case-raised" x="180.0" y="660.0" width="53.0" height="228.0" rx="3"/>
<a class="pin-conn" href="#conn-03" data-conn="03" aria-label="3 CM USB1"><title>3 · CM USB1</title><rect class="bp-metal" x="37.0" y="393.0" width="28.0" height="72.0" rx="14.0"/><rect class="bp-slot" x="48.0" y="402.0" width="6.0" height="54.0" rx="3"/><g class="bp-badge"><circle cx="102.0" cy="428.0" r="15"/><text x="102.0" y="434.5" text-anchor="middle">3</text></g></a>
<a class="pin-conn" href="#conn-04" data-conn="04" aria-label="4 CM ETH"><title>4 · CM ETH</title><rect class="bp-housing" x="27.0" y="482.0" width="41.0" height="108.0" rx="3"/><rect class="bp-pin bp-pin--eth" data-pin="1" x="44.0" y="579.5" width="7" height="7" rx="1"/><circle class="bp-pin bp-pin--eth" data-pin="2" cx="47.5" cy="569.6" r="3.5"/><circle class="bp-pin bp-pin--eth" data-pin="3" cx="47.5" cy="556.1" r="3.5"/><circle class="bp-pin bp-pin--eth" data-pin="4" cx="47.5" cy="542.7" r="3.5"/><circle class="bp-pin bp-pin--eth" data-pin="5" cx="47.5" cy="529.3" r="3.5"/><circle class="bp-pin bp-pin--eth" data-pin="6" cx="47.5" cy="515.9" r="3.5"/><circle class="bp-pin bp-pin--eth" data-pin="7" cx="47.5" cy="502.4" r="3.5"/><circle class="bp-pin bp-pin--eth" data-pin="8" cx="47.5" cy="489.0" r="3.5"/><g class="bp-badge"><circle cx="47.0" cy="606.0" r="15"/><text x="47.0" y="612.5" text-anchor="middle">4</text></g></a>
<a class="pin-conn" href="#conn-05" data-conn="05" aria-label="5 CM SD CARD"><title>5 · CM SD CARD</title><rect class="bp-slot-metal" x="75.0" y="472.0" width="19.0" height="110.0" rx="2"/><rect class="bp-slot-dark" x="79.0" y="478.0" width="11.0" height="98.0" rx="1"/><g class="bp-badge"><circle cx="122.0" cy="530.0" r="15"/><text x="122.0" y="536.5" text-anchor="middle">5</text></g></a>
<a class="pin-conn" href="#conn-06" data-conn="06" aria-label="6 PX4 ETH"><title>6 · PX4 ETH</title><rect class="bp-housing" x="27.0" y="632.0" width="41.0" height="73.0" rx="3"/><rect class="bp-pin bp-pin--eth" data-pin="1" x="44.0" y="694.5" width="7" height="7" rx="1"/><circle class="bp-pin bp-pin--eth" data-pin="2" cx="47.5" cy="678.3" r="3.5"/><circle class="bp-pin bp-pin--eth" data-pin="3" cx="47.5" cy="658.7" r="3.5"/><circle class="bp-pin bp-pin--eth" data-pin="4" cx="47.5" cy="639.0" r="3.5"/><g class="bp-badge"><circle cx="42.0" cy="722.0" r="15"/><text x="42.0" y="728.5" text-anchor="middle">6</text></g></a>
<a class="pin-conn" href="#conn-07" data-conn="07" aria-label="7 CM USB0"><title>7 · CM USB0</title><rect class="bp-metal" x="72.0" y="632.0" width="28.0" height="60.0" rx="4"/><path class="bp-slot" d="M79.0 640.0 L91.0 646.0 V678.0 L79.0 684.0 Z"/><g class="bp-badge"><circle cx="124.0" cy="666.0" r="15"/><text x="124.0" y="672.5" text-anchor="middle">7</text></g></a>
<a class="pin-conn" href="#conn-08" data-conn="08" aria-label="8 FMU USB"><title>8 · FMU USB</title><rect class="bp-metal" x="72.0" y="712.0" width="31.0" height="73.0" rx="15.5"/><rect class="bp-slot" x="84.5" y="721.0" width="6.0" height="55.0" rx="3"/><g class="bp-badge"><circle cx="130.0" cy="748.0" r="15"/><text x="130.0" y="754.5" text-anchor="middle">8</text></g></a>
<a class="pin-conn" href="#conn-09" data-conn="09" aria-label="9 PWR I2C"><title>9 · PWR I2C</title><rect class="bp-housing" x="27.0" y="813.0" width="41.0" height="72.0" rx="3"/><rect class="bp-pin bp-pin--power" data-pin="1" x="44.0" y="874.5" width="7" height="7" rx="1"/><circle class="bp-pin bp-pin--i2c" data-pin="2" cx="47.5" cy="858.7" r="3.5"/><circle class="bp-pin bp-pin--i2c" data-pin="3" cx="47.5" cy="839.3" r="3.5"/><circle class="bp-pin bp-pin--gnd" data-pin="4" cx="47.5" cy="820.0" r="3.5"/><g class="bp-badge"><circle cx="47.0" cy="902.0" r="15"/><text x="47.0" y="908.5" text-anchor="middle">9</text></g></a>
<a class="pin-conn" href="#conn-10" data-conn="10" aria-label="10 PWR IN 4S-8S"><title>10 · PWR IN 4S-8S</title><rect class="bp-xt30" x="75" y="810" width="44" height="78" rx="6"/><circle class="bp-gold" cx="97" cy="830" r="11"/><circle class="bp-gold" cx="97" cy="868" r="11"/><text class="bp-xt30-sign" x="97" y="840" text-anchor="middle">−</text><text class="bp-xt30-sign" x="97" y="877" text-anchor="middle">+</text><g class="bp-badge"><circle cx="146.0" cy="850.0" r="15"/><text x="146.0" y="856.5" text-anchor="middle">10</text></g></a>
<a class="pin-conn" href="#conn-11" data-conn="11" aria-label="11 FMU DEBUG"><title>11 · FMU DEBUG</title><rect class="bp-housing" x="38.0" y="970.0" width="30.0" height="98.0" rx="3"/><rect class="bp-pin bp-pin--power" data-pin="1" x="49.5" y="1057.5" width="7" height="7" rx="1"/><circle class="bp-pin bp-pin--uart" data-pin="2" cx="53.0" cy="1051.7" r="3.5"/><circle class="bp-pin bp-pin--uart" data-pin="3" cx="53.0" cy="1042.3" r="3.5"/><circle class="bp-pin bp-pin--debug" data-pin="4" cx="53.0" cy="1033.0" r="3.5"/><circle class="bp-pin bp-pin--debug" data-pin="5" cx="53.0" cy="1023.7" r="3.5"/><circle class="bp-pin bp-pin--debug" data-pin="6" cx="53.0" cy="1014.3" r="3.5"/><circle class="bp-pin bp-pin--gpio" data-pin="7" cx="53.0" cy="1005.0" r="3.5"/><circle class="bp-pin bp-pin--gpio" data-pin="8" cx="53.0" cy="995.7" r="3.5"/><circle class="bp-pin bp-pin--debug" data-pin="9" cx="53.0" cy="986.3" r="3.5"/><circle class="bp-pin bp-pin--gnd" data-pin="10" cx="53.0" cy="977.0" r="3.5"/><g class="bp-badge"><circle cx="90.0" cy="1018.0" r="15"/><text x="90.0" y="1024.5" text-anchor="middle">11</text></g></a>
<a class="pin-conn" href="#conn-12" data-conn="12" aria-label="12 I/O DEBUG"><title>12 · I/O DEBUG</title><rect class="bp-housing" x="38.0" y="1075.0" width="30.0" height="98.0" rx="3"/><rect class="bp-pin bp-pin--power" data-pin="1" x="49.5" y="1162.5" width="7" height="7" rx="1"/><circle class="bp-pin bp-pin--uart" data-pin="2" cx="53.0" cy="1156.7" r="3.5"/><circle class="bp-pin bp-pin--nc" data-pin="3" cx="53.0" cy="1147.3" r="3.5"/><circle class="bp-pin bp-pin--debug" data-pin="4" cx="53.0" cy="1138.0" r="3.5"/><circle class="bp-pin bp-pin--debug" data-pin="5" cx="53.0" cy="1128.7" r="3.5"/><circle class="bp-pin bp-pin--debug" data-pin="6" cx="53.0" cy="1119.3" r="3.5"/><circle class="bp-pin bp-pin--gpio" data-pin="7" cx="53.0" cy="1110.0" r="3.5"/><circle class="bp-pin bp-pin--gpio" data-pin="8" cx="53.0" cy="1100.7" r="3.5"/><circle class="bp-pin bp-pin--debug" data-pin="9" cx="53.0" cy="1091.3" r="3.5"/><circle class="bp-pin bp-pin--gnd" data-pin="10" cx="53.0" cy="1082.0" r="3.5"/><g class="bp-badge"><circle cx="90.0" cy="1124.0" r="15"/><text x="90.0" y="1130.5" text-anchor="middle">12</text></g></a>
<path class="bp-case" d="M1113 285 H936 L906 314 V660 H883 V888 L892 898 H1009 V1197 H1113 Z"/>
<rect class="bp-case-raised" x="908.0" y="418.0" width="54.0" height="222.0" rx="4"/>
<rect class="bp-case-raised" x="883.0" y="660.0" width="53.0" height="228.0" rx="3"/>
<a class="pin-conn" href="#conn-27" data-conn="27" aria-label="27 PWR BUT"><title>27 · PWR BUT</title><rect class="bp-dark" x="1028.0" y="313.0" width="24.0" height="62.0" rx="3"/><rect class="bp-metal" x="1034.0" y="322.0" width="12.0" height="44.0" rx="2"/><g class="bp-badge"><circle cx="995.0" cy="344.0" r="15"/><text x="995.0" y="350.5" text-anchor="middle">27</text></g></a>
<a class="pin-conn" href="#conn-03" data-conn="03" aria-label="3 CM USB2"><title>3 · CM USB2</title><rect class="bp-metal" x="1050.0" y="393.0" width="28.0" height="72.0" rx="14.0"/><rect class="bp-slot" x="1061.0" y="402.0" width="6.0" height="54.0" rx="3"/><g class="bp-badge"><circle cx="1012.0" cy="428.0" r="15"/><text x="1012.0" y="434.5" text-anchor="middle">3</text></g></a>
<a class="pin-conn" href="#conn-28" data-conn="28" aria-label="28 PX SD CARD"><title>28 · PX SD CARD</title><rect class="bp-slot-metal" x="1022.0" y="677.0" width="19.0" height="98.0" rx="2"/><rect class="bp-slot-dark" x="1026.0" y="683.0" width="11.0" height="86.0" rx="1"/><g class="bp-badge"><circle cx="992.0" cy="726.0" r="15"/><text x="992.0" y="732.5" text-anchor="middle">28</text></g></a>
<a class="pin-conn" href="#conn-29" data-conn="29" aria-label="29 CM I2C"><title>29 · CM I2C</title><rect class="bp-housing" x="1000.0" y="790.0" width="36.0" height="82.0" rx="3"/><rect class="bp-pin bp-pin--power" data-pin="1" x="1014.5" y="861.5" width="7" height="7" rx="1"/><circle class="bp-pin bp-pin--i2c" data-pin="2" cx="1018.0" cy="851.4" r="3.5"/><circle class="bp-pin bp-pin--i2c" data-pin="3" cx="1018.0" cy="837.8" r="3.5"/><circle class="bp-pin bp-pin--i2c" data-pin="4" cx="1018.0" cy="824.2" r="3.5"/><circle class="bp-pin bp-pin--i2c" data-pin="5" cx="1018.0" cy="810.6" r="3.5"/><circle class="bp-pin bp-pin--gnd" data-pin="6" cx="1018.0" cy="797.0" r="3.5"/><g class="bp-badge"><circle cx="980.0" cy="832.0" r="15"/><text x="980.0" y="838.5" text-anchor="middle">29</text></g></a>
<a class="pin-conn" href="#conn-30" data-conn="30" aria-label="30 CM FAN"><title>30 · CM FAN</title><rect class="bp-housing" x="1050.0" y="846.0" width="28.0" height="46.0" rx="3"/><rect class="bp-pin bp-pin--power" data-pin="1" x="1060.5" y="849.5" width="7" height="7" rx="1"/><circle class="bp-pin bp-pin--pwm" data-pin="2" cx="1064.0" cy="863.7" r="3.5"/><circle class="bp-pin bp-pin--gnd" data-pin="3" cx="1064.0" cy="874.3" r="3.5"/><circle class="bp-pin bp-pin--pwm" data-pin="4" cx="1064.0" cy="885.0" r="3.5"/><g class="bp-badge"><circle cx="1092.0" cy="822.0" r="15"/><text x="1092.0" y="828.5" text-anchor="middle">30</text></g></a>
<a class="pin-conn" href="#conn-31" data-conn="31" aria-label="31 CM GPIO / UART"><title>31 · CM GPIO / UART</title><rect class="bp-housing" x="1050.0" y="905.0" width="38.0" height="115.0" rx="3"/><rect class="bp-pin bp-pin--power" data-pin="1" x="1065.5" y="908.5" width="7" height="7" rx="1"/><circle class="bp-pin bp-pin--gpio" data-pin="2" cx="1069.0" cy="923.2" r="3.5"/><circle class="bp-pin bp-pin--gpio" data-pin="3" cx="1069.0" cy="934.4" r="3.5"/><circle class="bp-pin bp-pin--gpio" data-pin="4" cx="1069.0" cy="945.7" r="3.5"/><circle class="bp-pin bp-pin--gpio" data-pin="5" cx="1069.0" cy="956.9" r="3.5"/><circle class="bp-pin bp-pin--gpio" data-pin="6" cx="1069.0" cy="968.1" r="3.5"/><circle class="bp-pin bp-pin--gpio" data-pin="7" cx="1069.0" cy="979.3" r="3.5"/><circle class="bp-pin bp-pin--uart" data-pin="8" cx="1069.0" cy="990.6" r="3.5"/><circle class="bp-pin bp-pin--uart" data-pin="9" cx="1069.0" cy="1001.8" r="3.5"/><circle class="bp-pin bp-pin--gnd" data-pin="10" cx="1069.0" cy="1013.0" r="3.5"/><g class="bp-badge"><circle cx="1030.0" cy="962.0" r="15"/><text x="1030.0" y="968.5" text-anchor="middle">31</text></g></a>
<a class="pin-conn" href="#conn-32" data-conn="32" aria-label="32 CM SPI / PWM"><title>32 · CM SPI / PWM</title><rect class="bp-housing" x="1050.0" y="1035.0" width="38.0" height="120.0" rx="3"/><rect class="bp-pin bp-pin--power" data-pin="1" x="1065.5" y="1038.5" width="7" height="7" rx="1"/><circle class="bp-pin bp-pin--spi" data-pin="2" cx="1069.0" cy="1053.8" r="3.5"/><circle class="bp-pin bp-pin--spi" data-pin="3" cx="1069.0" cy="1065.6" r="3.5"/><circle class="bp-pin bp-pin--spi" data-pin="4" cx="1069.0" cy="1077.3" r="3.5"/><circle class="bp-pin bp-pin--spi" data-pin="5" cx="1069.0" cy="1089.1" r="3.5"/><circle class="bp-pin bp-pin--pwm" data-pin="6" cx="1069.0" cy="1100.9" r="3.5"/><circle class="bp-pin bp-pin--pwm" data-pin="7" cx="1069.0" cy="1112.7" r="3.5"/><circle class="bp-pin bp-pin--pwm" data-pin="8" cx="1069.0" cy="1124.4" r="3.5"/><circle class="bp-pin bp-pin--pwm" data-pin="9" cx="1069.0" cy="1136.2" r="3.5"/><circle class="bp-pin bp-pin--gnd" data-pin="10" cx="1069.0" cy="1148.0" r="3.5"/><g class="bp-badge"><circle cx="1030.0" cy="1095.0" r="15"/><text x="1030.0" y="1101.5" text-anchor="middle">32</text></g></a>
<rect class="bp-case" x="297.0" y="5.0" width="508.0" height="177.0" rx="10"/>
<rect class="bp-case-raised" x="433.0" y="182.0" width="232.0" height="50.0" rx="4"/>
<rect class="bp-case-far" x="340.0" y="40.0" width="382.0" height="30.0" rx="3"/>
<rect class="bp-fin" x="306.0" y="118.0" width="8.0" height="64.0" rx="2"/>
<rect class="bp-fin" x="325.3" y="118.0" width="8.0" height="64.0" rx="2"/>
<rect class="bp-fin" x="344.6" y="118.0" width="8.0" height="64.0" rx="2"/>
<rect class="bp-fin" x="363.9" y="118.0" width="8.0" height="64.0" rx="2"/>
<rect class="bp-fin" x="383.2" y="118.0" width="8.0" height="64.0" rx="2"/>
<rect class="bp-fin" x="402.5" y="118.0" width="8.0" height="64.0" rx="2"/>
<rect class="bp-fin" x="421.8" y="118.0" width="8.0" height="64.0" rx="2"/>
<rect class="bp-fin" x="441.1" y="118.0" width="8.0" height="74.0" rx="2"/>
<rect class="bp-fin" x="460.4" y="118.0" width="8.0" height="74.0" rx="2"/>
<rect class="bp-fin" x="479.7" y="118.0" width="8.0" height="74.0" rx="2"/>
<rect class="bp-fin" x="499.0" y="118.0" width="8.0" height="74.0" rx="2"/>
<rect class="bp-fin" x="518.3" y="118.0" width="8.0" height="74.0" rx="2"/>
<rect class="bp-fin" x="537.6" y="118.0" width="8.0" height="74.0" rx="2"/>
<rect class="bp-fin" x="556.9" y="118.0" width="8.0" height="74.0" rx="2"/>
<rect class="bp-fin" x="576.2" y="118.0" width="8.0" height="74.0" rx="2"/>
<rect class="bp-fin" x="595.5" y="118.0" width="8.0" height="74.0" rx="2"/>
<rect class="bp-fin" x="614.8" y="118.0" width="8.0" height="74.0" rx="2"/>
<rect class="bp-fin" x="634.1" y="118.0" width="8.0" height="74.0" rx="2"/>
<rect class="bp-fin" x="653.4" y="118.0" width="8.0" height="74.0" rx="2"/>
<rect class="bp-fin" x="672.7" y="118.0" width="8.0" height="64.0" rx="2"/>
<rect class="bp-fin" x="692.0" y="118.0" width="8.0" height="64.0" rx="2"/>
<rect class="bp-fin" x="711.3" y="118.0" width="8.0" height="64.0" rx="2"/>
<rect class="bp-fin" x="730.6" y="118.0" width="8.0" height="64.0" rx="2"/>
<rect class="bp-fin" x="749.9" y="118.0" width="8.0" height="64.0" rx="2"/>
<rect class="bp-fin" x="769.2" y="118.0" width="8.0" height="64.0" rx="2"/>
<rect class="bp-fin" x="788.5" y="118.0" width="8.0" height="64.0" rx="2"/>
<a class="pin-conn" href="#conn-01" data-conn="01" aria-label="1 CSI CAM2"><title>1 · CSI CAM2</title><rect class="bp-dark" x="350.0" y="46.0" width="140.0" height="16.0" rx="2"/><rect class="bp-gold" x="356.0" y="52.0" width="128.0" height="4.0" rx="1"/><g class="bp-badge"><circle cx="420.0" cy="22.0" r="15"/><text x="420.0" y="28.5" text-anchor="middle">1</text></g></a>
<a class="pin-conn" href="#conn-01" data-conn="01" aria-label="1 CSI CAM1"><title>1 · CSI CAM1</title><rect class="bp-dark" x="515.0" y="46.0" width="140.0" height="16.0" rx="2"/><rect class="bp-gold" x="521.0" y="52.0" width="128.0" height="4.0" rx="1"/><g class="bp-badge"><circle cx="585.0" cy="22.0" r="15"/><text x="585.0" y="28.5" text-anchor="middle">1</text></g></a>
<a class="pin-conn" href="#conn-02" data-conn="02" aria-label="2 HDMI"><title>2 · HDMI</title><rect class="bp-metal" x="668.0" y="44.0" width="48.0" height="22.0" rx="11.0"/><rect class="bp-slot" x="677.0" y="52.0" width="30.0" height="6.0" rx="3"/><g class="bp-badge"><circle cx="692.0" cy="20.0" r="15"/><text x="692.0" y="26.5" text-anchor="middle">2</text></g></a>
<rect class="bp-case-raised" x="437.0" y="1243.0" width="236.0" height="25.0" rx="4"/>
<rect class="bp-case" x="297.0" y="1266.0" width="518.0" height="212.0" rx="10"/>
<path class="bp-step" d="M297 1305H815M297 1372H815"/>
<rect class="bp-case-far" x="340.0" y="1372.0" width="85.0" height="40.0" rx="2"/>
<rect class="bp-case-far" x="688.0" y="1372.0" width="87.0" height="40.0" rx="2"/>
<a class="pin-conn" href="#conn-33" data-conn="33" aria-label="33 CAN 2"><title>33 · CAN 2</title><rect class="bp-housing" x="440.0" y="1412.0" width="72.0" height="40.0" rx="3"/><rect class="bp-pin bp-pin--power" data-pin="1" x="501.5" y="1428.5" width="7" height="7" rx="1"/><circle class="bp-pin bp-pin--can" data-pin="2" cx="485.7" cy="1432.0" r="3.5"/><circle class="bp-pin bp-pin--can" data-pin="3" cx="466.3" cy="1432.0" r="3.5"/><circle class="bp-pin bp-pin--gnd" data-pin="4" cx="447.0" cy="1432.0" r="3.5"/><g class="bp-badge"><circle cx="476.0" cy="1388.0" r="15"/><text x="476.0" y="1394.5" text-anchor="middle">33</text></g></a>
<a class="pin-conn" href="#conn-33" data-conn="33" aria-label="33 CM CAN"><title>33 · CM CAN</title><rect class="bp-housing" x="600.0" y="1412.0" width="72.0" height="40.0" rx="3"/><rect class="bp-pin bp-pin--power" data-pin="1" x="661.5" y="1428.5" width="7" height="7" rx="1"/><circle class="bp-pin bp-pin--can" data-pin="2" cx="645.7" cy="1432.0" r="3.5"/><circle class="bp-pin bp-pin--can" data-pin="3" cx="626.3" cy="1432.0" r="3.5"/><circle class="bp-pin bp-pin--gnd" data-pin="4" cx="607.0" cy="1432.0" r="3.5"/><g class="bp-badge"><circle cx="636.0" cy="1388.0" r="15"/><text x="636.0" y="1394.5" text-anchor="middle">33</text></g></a>
<text class="bp-fwd" x="551" y="-12" text-anchor="middle">FRONT</text>
<text class="bp-fwd" x="557" y="272" text-anchor="middle">TOP</text>
<text class="bp-fwd" x="118" y="272" text-anchor="middle">LEFT SIDE</text>
<text class="bp-fwd" x="998" y="272" text-anchor="middle">RIGHT SIDE</text>
<text class="bp-fwd" x="556" y="1510" text-anchor="middle">BACK</text>
</svg>
<figcaption>Top view in the centre; the front and back ends and both sides are folded out around it</figcaption>
</figure>
</div>

<nav class="pin-index" aria-label="Connectors">
<a href="#conn-01" data-conn="01"><b>01</b> CSI CAM1 / CSI CAM2</a>
<a href="#conn-02" data-conn="02"><b>02</b> HDMI</a>
<a href="#conn-03" data-conn="03"><b>03</b> CM USB1 / CM USB2</a>
<a href="#conn-04" data-conn="04"><b>04</b> CM ETH</a>
<a href="#conn-05" data-conn="05"><b>05</b> CM SD CARD</a>
<a href="#conn-06" data-conn="06"><b>06</b> PX4 ETH</a>
<a href="#conn-07" data-conn="07"><b>07</b> CM USB0</a>
<a href="#conn-08" data-conn="08"><b>08</b> FMU USB</a>
<a href="#conn-09" data-conn="09"><b>09</b> PWR I2C</a>
<a href="#conn-10" data-conn="10"><b>10</b> PWR IN 4S-8S</a>
<a href="#conn-11" data-conn="11"><b>11</b> FMU DEBUG</a>
<a href="#conn-12" data-conn="12"><b>12</b> I/O DEBUG</a>
<a href="#conn-13" data-conn="13"><b>13</b> FAN</a>
<a href="#conn-14" data-conn="14"><b>14</b> SENSOR BOARD</a>
<a href="#conn-15" data-conn="15"><b>15</b> CM SWITCH</a>
<a href="#conn-16" data-conn="16"><b>16</b> TELEM1</a>
<a href="#conn-17" data-conn="17"><b>17</b> TELEM2</a>
<a href="#conn-18" data-conn="18"><b>18</b> UART/I2C</a>
<a href="#conn-19" data-conn="19"><b>19</b> GPS2</a>
<a href="#conn-20" data-conn="20"><b>20</b> I2C2</a>
<a href="#conn-21" data-conn="21"><b>21</b> CAN 1</a>
<a href="#conn-22" data-conn="22"><b>22</b> GPS1</a>
<a href="#conn-23" data-conn="23"><b>23</b> PPM/SBUS RC</a>
<a href="#conn-24" data-conn="24"><b>24</b> SPI</a>
<a href="#conn-25" data-conn="25"><b>25</b> I/O PWM OUT</a>
<a href="#conn-26" data-conn="26"><b>26</b> FMU PWM OUT</a>
<a href="#conn-27" data-conn="27"><b>27</b> PWR BUT</a>
<a href="#conn-28" data-conn="28"><b>28</b> PX SD CARD</a>
<a href="#conn-29" data-conn="29"><b>29</b> CM I2C</a>
<a href="#conn-30" data-conn="30"><b>30</b> CM FAN</a>
<a href="#conn-31" data-conn="31"><b>31</b> CM GPIO / UART</a>
<a href="#conn-32" data-conn="32"><b>32</b> CM SPI / PWM</a>
<a href="#conn-33" data-conn="33"><b>33</b> CAN 2 / CM CAN</a>
</nav>

<div class="pin-sheets">
<section class="pin-sheet" id="conn-01" data-conn="01">
<p class="pin-sheet__eyebrow">01 · Front end</p>
<p class="pin-sheet__title">CSI CAM1 / CSI CAM2</p>
<div class="pin-sheet__facts">
<div><span>Connector</span><b>22-pin FFC, 0.5 mm</b></div>
<div><span>Interface</span><b>MIPI CSI camera / display</b></div>
</div>
<p class="pin-sheet__note">Standard interface; no user wiring.</p>
</section>
<section class="pin-sheet" id="conn-02" data-conn="02">
<p class="pin-sheet__eyebrow">02 · Front end</p>
<p class="pin-sheet__title">HDMI</p>
<div class="pin-sheet__facts">
<div><span>Connector</span><b>Micro HDMI</b></div>
<div><span>Interface</span><b>CM5 video output</b></div>
</div>
<p class="pin-sheet__note">Standard interface; no user wiring.</p>
</section>
<section class="pin-sheet" id="conn-03" data-conn="03">
<p class="pin-sheet__eyebrow">03 · Left and right side</p>
<p class="pin-sheet__title">CM USB1 / CM USB2</p>
<div class="pin-sheet__facts">
<div><span>Connector</span><b>USB 3.0 Type-C</b></div>
<div><span>Interface</span><b>CM5 USB host</b></div>
</div>
<p class="pin-sheet__note">Standard interface; no user wiring.</p>
</section>
<section class="pin-sheet" id="conn-04" data-conn="04">
<p class="pin-sheet__eyebrow">04 · Left side · 8 pin</p>
<div class="pin-sheet__head">
<p class="pin-sheet__title">CM ETH</p>
<div class="pin-strip" aria-hidden="true"><span class="pin-dot pin-dot--eth pin-dot--one" data-pin="1" title="1 · BI_DA+"></span><span class="pin-dot pin-dot--eth" data-pin="2" title="2 · BI_DA-"></span><span class="pin-dot pin-dot--eth" data-pin="3" title="3 · BI_DB+"></span><span class="pin-dot pin-dot--eth" data-pin="4" title="4 · BI_DC+"></span><span class="pin-dot pin-dot--eth" data-pin="5" title="5 · BI_DC-"></span><span class="pin-dot pin-dot--eth" data-pin="6" title="6 · BI_DB-"></span><span class="pin-dot pin-dot--eth" data-pin="7" title="7 · BI_DD+"></span><span class="pin-dot pin-dot--eth" data-pin="8" title="8 · BI_DD-"></span></div>
</div>
<div class="pin-sheet__facts">
<div><span>Connector</span><b>JST-GH · 8 pin</b></div>
<div><span>Interface</span><b>CM5 1 Gbps Ethernet</b></div>
</div>
<table class="pin-table">
<thead><tr><th>Pin</th><th>Signal</th><th>Type</th><th>Level</th><th>Description</th></tr></thead>
<tbody>
<tr data-pin="1"><td>1</td><td class="pin-sig">BI_DA+</td><td><span class="pin-type pin-type--eth">Ethernet</span></td><td class="pin-level">—</td><td>1000BASE-T Pair A +</td></tr>
<tr data-pin="2"><td>2</td><td class="pin-sig">BI_DA-</td><td><span class="pin-type pin-type--eth">Ethernet</span></td><td class="pin-level">—</td><td>1000BASE-T Pair A −</td></tr>
<tr data-pin="3"><td>3</td><td class="pin-sig">BI_DB+</td><td><span class="pin-type pin-type--eth">Ethernet</span></td><td class="pin-level">—</td><td>1000BASE-T Pair B +</td></tr>
<tr data-pin="4"><td>4</td><td class="pin-sig">BI_DC+</td><td><span class="pin-type pin-type--eth">Ethernet</span></td><td class="pin-level">—</td><td>1000BASE-T Pair C +</td></tr>
<tr data-pin="5"><td>5</td><td class="pin-sig">BI_DC-</td><td><span class="pin-type pin-type--eth">Ethernet</span></td><td class="pin-level">—</td><td>1000BASE-T Pair C −</td></tr>
<tr data-pin="6"><td>6</td><td class="pin-sig">BI_DB-</td><td><span class="pin-type pin-type--eth">Ethernet</span></td><td class="pin-level">—</td><td>1000BASE-T Pair B −</td></tr>
<tr data-pin="7"><td>7</td><td class="pin-sig">BI_DD+</td><td><span class="pin-type pin-type--eth">Ethernet</span></td><td class="pin-level">—</td><td>1000BASE-T Pair D +</td></tr>
<tr data-pin="8"><td>8</td><td class="pin-sig">BI_DD-</td><td><span class="pin-type pin-type--eth">Ethernet</span></td><td class="pin-level">—</td><td>1000BASE-T Pair D −</td></tr>
</tbody>
</table>
</section>
<section class="pin-sheet" id="conn-05" data-conn="05">
<p class="pin-sheet__eyebrow">05 · Left side</p>
<p class="pin-sheet__title">CM SD CARD</p>
<div class="pin-sheet__facts">
<div><span>Connector</span><b>microSD</b></div>
<div><span>Interface</span><b>CM5 storage (CM5 Lite only)</b></div>
</div>
<p class="pin-sheet__note">Standard interface; no user wiring.</p>
</section>
<section class="pin-sheet" id="conn-06" data-conn="06">
<p class="pin-sheet__eyebrow">06 · Left side · 4 pin</p>
<div class="pin-sheet__head">
<p class="pin-sheet__title">PX4 ETH</p>
<div class="pin-strip" aria-hidden="true"><span class="pin-dot pin-dot--eth pin-dot--one" data-pin="1" title="1 · TX-N"></span><span class="pin-dot pin-dot--eth" data-pin="2" title="2 · TX-P"></span><span class="pin-dot pin-dot--eth" data-pin="3" title="3 · RX-N"></span><span class="pin-dot pin-dot--eth" data-pin="4" title="4 · RX-P"></span></div>
</div>
<div class="pin-sheet__facts">
<div><span>Connector</span><b>JST-GH · 4 pin</b></div>
<div><span>Interface</span><b>FMU Ethernet</b></div>
</div>
<table class="pin-table">
<thead><tr><th>Pin</th><th>Signal</th><th>Type</th><th>Level</th><th>Description</th></tr></thead>
<tbody>
<tr data-pin="1"><td>1</td><td class="pin-sig">TX-N</td><td><span class="pin-type pin-type--eth">Ethernet</span></td><td class="pin-level">—</td><td>ETH TX-N</td></tr>
<tr data-pin="2"><td>2</td><td class="pin-sig">TX-P</td><td><span class="pin-type pin-type--eth">Ethernet</span></td><td class="pin-level">—</td><td>ETH TX-P</td></tr>
<tr data-pin="3"><td>3</td><td class="pin-sig">RX-N</td><td><span class="pin-type pin-type--eth">Ethernet</span></td><td class="pin-level">—</td><td>ETH RX-N</td></tr>
<tr data-pin="4"><td>4</td><td class="pin-sig">RX-P</td><td><span class="pin-type pin-type--eth">Ethernet</span></td><td class="pin-level">—</td><td>ETH RX-P</td></tr>
</tbody>
</table>
</section>
<section class="pin-sheet" id="conn-07" data-conn="07">
<p class="pin-sheet__eyebrow">07 · Left side</p>
<p class="pin-sheet__title">CM USB0</p>
<div class="pin-sheet__facts">
<div><span>Connector</span><b>USB 2.0 Micro-B</b></div>
<div><span>Interface</span><b>CM5 USB 2.0 port</b></div>
</div>
<p class="pin-sheet__note">Standard interface; no user wiring.</p>
</section>
<section class="pin-sheet" id="conn-08" data-conn="08">
<p class="pin-sheet__eyebrow">08 · Left side</p>
<p class="pin-sheet__title">FMU USB</p>
<div class="pin-sheet__facts">
<div><span>Connector</span><b>USB Type-C</b></div>
<div><span>Interface</span><b>FMU USB 2.0 (OTG1) · SERIAL0</b></div>
</div>
<p class="pin-sheet__note">Standard interface; no user wiring.</p>
</section>
<section class="pin-sheet" id="conn-09" data-conn="09">
<p class="pin-sheet__eyebrow">09 · Left side · 4 pin</p>
<div class="pin-sheet__head">
<p class="pin-sheet__title">PWR I2C</p>
<div class="pin-strip" aria-hidden="true"><span class="pin-dot pin-dot--power pin-dot--one" data-pin="1" title="1 · 5V"></span><span class="pin-dot pin-dot--i2c" data-pin="2" title="2 · SCL"></span><span class="pin-dot pin-dot--i2c" data-pin="3" title="3 · SDA"></span><span class="pin-dot pin-dot--gnd" data-pin="4" title="4 · GND"></span></div>
</div>
<div class="pin-sheet__facts">
<div><span>Connector</span><b>JST-GH · 4 pin</b></div>
<div><span>Interface</span><b>Power monitor</b></div>
</div>
<table class="pin-table">
<thead><tr><th>Pin</th><th>Signal</th><th>Type</th><th>Level</th><th>Description</th></tr></thead>
<tbody>
<tr data-pin="1"><td>1</td><td class="pin-sig">5V</td><td><span class="pin-type pin-type--power">Power</span></td><td class="pin-level">5 V</td><td>System 5V</td></tr>
<tr data-pin="2"><td>2</td><td class="pin-sig">SCL</td><td><span class="pin-type pin-type--i2c">I2C</span></td><td class="pin-level">3.3 V</td><td>I2C1 SCL</td></tr>
<tr data-pin="3"><td>3</td><td class="pin-sig">SDA</td><td><span class="pin-type pin-type--i2c">I2C</span></td><td class="pin-level">3.3 V</td><td>I2C1 SDA</td></tr>
<tr data-pin="4"><td>4</td><td class="pin-sig">GND</td><td><span class="pin-type pin-type--gnd">Ground</span></td><td class="pin-level">0 V</td><td>Ground</td></tr>
</tbody>
</table>
</section>
<section class="pin-sheet" id="conn-10" data-conn="10">
<p class="pin-sheet__eyebrow">10 · Left side · 2 pin</p>
<div class="pin-sheet__head">
<p class="pin-sheet__title">PWR IN 4S-8S</p>
<div class="pin-strip" aria-hidden="true"><span class="pin-dot pin-dot--power pin-dot--one" data-pin="1" title="1 · + (4S-8S)"></span><span class="pin-dot pin-dot--gnd" data-pin="2" title="2 · − (GND)"></span></div>
</div>
<div class="pin-sheet__facts">
<div><span>Connector</span><b>XT30</b></div>
<div><span>Interface</span><b>Main power</b></div>
</div>
<table class="pin-table">
<thead><tr><th>Pin</th><th>Signal</th><th>Type</th><th>Level</th><th>Description</th></tr></thead>
<tbody>
<tr data-pin="1"><td>1</td><td class="pin-sig">+ (4S-8S)</td><td><span class="pin-type pin-type--power">Power</span></td><td class="pin-level">4S-8S</td><td>Main power input, 4S to 8S LiPo</td></tr>
<tr data-pin="2"><td>2</td><td class="pin-sig">− (GND)</td><td><span class="pin-type pin-type--gnd">Ground</span></td><td class="pin-level">0 V</td><td>Ground</td></tr>
</tbody>
</table>
</section>
<section class="pin-sheet" id="conn-11" data-conn="11">
<p class="pin-sheet__eyebrow">11 · Left side · 10 pin</p>
<div class="pin-sheet__head">
<p class="pin-sheet__title">FMU DEBUG</p>
<div class="pin-strip" aria-hidden="true"><span class="pin-dot pin-dot--power pin-dot--one" data-pin="1" title="1 · FMU 3.3V"></span><span class="pin-dot pin-dot--uart" data-pin="2" title="2 · TX(3)"></span><span class="pin-dot pin-dot--uart" data-pin="3" title="3 · RX(3)"></span><span class="pin-dot pin-dot--debug" data-pin="4" title="4 · SWDIO"></span><span class="pin-dot pin-dot--debug" data-pin="5" title="5 · SWCLK"></span><span class="pin-dot pin-dot--debug" data-pin="6" title="6 · SCK-EXT"></span><span class="pin-dot pin-dot--gpio" data-pin="7" title="7 · NFC-GPIO"></span><span class="pin-dot pin-dot--gpio" data-pin="8" title="8 · PH11-GPIO"></span><span class="pin-dot pin-dot--debug" data-pin="9" title="9 · FMU NRST"></span><span class="pin-dot pin-dot--gnd" data-pin="10" title="10 · GND"></span></div>
</div>
<div class="pin-sheet__facts">
<div><span>Connector</span><b>JST-SH · 10 pin</b></div>
<div><span>Interface</span><b>SWD + USART3</b></div>
</div>
<table class="pin-table">
<thead><tr><th>Pin</th><th>Signal</th><th>Type</th><th>Level</th><th>Description</th></tr></thead>
<tbody>
<tr data-pin="1"><td>1</td><td class="pin-sig">FMU 3.3V</td><td><span class="pin-type pin-type--power">Power</span></td><td class="pin-level">3.3 V</td><td>FMU VDD 3.3V</td></tr>
<tr data-pin="2"><td>2</td><td class="pin-sig">TX(3)</td><td><span class="pin-type pin-type--uart">UART</span></td><td class="pin-level">3.3 V</td><td>USART3 TX Debug</td></tr>
<tr data-pin="3"><td>3</td><td class="pin-sig">RX(3)</td><td><span class="pin-type pin-type--uart">UART</span></td><td class="pin-level">3.3 V</td><td>USART3 RX Debug</td></tr>
<tr data-pin="4"><td>4</td><td class="pin-sig">SWDIO</td><td><span class="pin-type pin-type--debug">Debug</span></td><td class="pin-level">3.3 V</td><td>FMU SWDIO</td></tr>
<tr data-pin="5"><td>5</td><td class="pin-sig">SWCLK</td><td><span class="pin-type pin-type--debug">Debug</span></td><td class="pin-level">3.3 V</td><td>FMU SWCLK</td></tr>
<tr data-pin="6"><td>6</td><td class="pin-sig">SCK-EXT</td><td><span class="pin-type pin-type--debug">Debug</span></td><td class="pin-level">3.3 V</td><td>SPI6 SCK (external 1)</td></tr>
<tr data-pin="7"><td>7</td><td class="pin-sig">NFC-GPIO</td><td><span class="pin-type pin-type--gpio">GPIO</span></td><td class="pin-level">3.3 V</td><td>NFC GPIO</td></tr>
<tr data-pin="8"><td>8</td><td class="pin-sig">PH11-GPIO</td><td><span class="pin-type pin-type--gpio">GPIO</span></td><td class="pin-level">3.3 V</td><td>PH11</td></tr>
<tr data-pin="9"><td>9</td><td class="pin-sig">FMU NRST</td><td><span class="pin-type pin-type--debug">Debug</span></td><td class="pin-level">3.3 V</td><td>FMU NRST</td></tr>
<tr data-pin="10"><td>10</td><td class="pin-sig">GND</td><td><span class="pin-type pin-type--gnd">Ground</span></td><td class="pin-level">0 V</td><td>Ground</td></tr>
</tbody>
</table>
</section>
<section class="pin-sheet" id="conn-12" data-conn="12">
<p class="pin-sheet__eyebrow">12 · Left side · 10 pin</p>
<div class="pin-sheet__head">
<p class="pin-sheet__title">I/O DEBUG</p>
<div class="pin-strip" aria-hidden="true"><span class="pin-dot pin-dot--power pin-dot--one" data-pin="1" title="1 · IO 3.3V"></span><span class="pin-dot pin-dot--uart" data-pin="2" title="2 · TX(1)"></span><span class="pin-dot pin-dot--nc" data-pin="3" title="3 · NC"></span><span class="pin-dot pin-dot--debug" data-pin="4" title="4 · SWDIO"></span><span class="pin-dot pin-dot--debug" data-pin="5" title="5 · SWCLK"></span><span class="pin-dot pin-dot--debug" data-pin="6" title="6 · SWO"></span><span class="pin-dot pin-dot--gpio" data-pin="7" title="7 · SPARE-1"></span><span class="pin-dot pin-dot--gpio" data-pin="8" title="8 · SPARE-2"></span><span class="pin-dot pin-dot--debug" data-pin="9" title="9 · IO NRST"></span><span class="pin-dot pin-dot--gnd" data-pin="10" title="10 · GND"></span></div>
</div>
<div class="pin-sheet__facts">
<div><span>Connector</span><b>JST-SH · 10 pin</b></div>
<div><span>Interface</span><b>SWD + USART1</b></div>
</div>
<table class="pin-table">
<thead><tr><th>Pin</th><th>Signal</th><th>Type</th><th>Level</th><th>Description</th></tr></thead>
<tbody>
<tr data-pin="1"><td>1</td><td class="pin-sig">IO 3.3V</td><td><span class="pin-type pin-type--power">Power</span></td><td class="pin-level">3.3 V</td><td>IO VDD 3.3V</td></tr>
<tr data-pin="2"><td>2</td><td class="pin-sig">TX(1)</td><td><span class="pin-type pin-type--uart">UART</span></td><td class="pin-level">3.3 V</td><td>IO USART1 TX Debug</td></tr>
<tr data-pin="3"><td>3</td><td class="pin-sig">NC</td><td><span class="pin-type pin-type--nc">NC</span></td><td class="pin-level">—</td><td>Not connected</td></tr>
<tr data-pin="4"><td>4</td><td class="pin-sig">SWDIO</td><td><span class="pin-type pin-type--debug">Debug</span></td><td class="pin-level">3.3 V</td><td>IO SWDIO</td></tr>
<tr data-pin="5"><td>5</td><td class="pin-sig">SWCLK</td><td><span class="pin-type pin-type--debug">Debug</span></td><td class="pin-level">3.3 V</td><td>IO SWCLK</td></tr>
<tr data-pin="6"><td>6</td><td class="pin-sig">SWO</td><td><span class="pin-type pin-type--debug">Debug</span></td><td class="pin-level">3.3 V</td><td>IO SWO</td></tr>
<tr data-pin="7"><td>7</td><td class="pin-sig">SPARE-1</td><td><span class="pin-type pin-type--gpio">GPIO</span></td><td class="pin-level">3.3 V</td><td>IO Spare GPIO1</td></tr>
<tr data-pin="8"><td>8</td><td class="pin-sig">SPARE-2</td><td><span class="pin-type pin-type--gpio">GPIO</span></td><td class="pin-level">3.3 V</td><td>IO Spare GPIO2</td></tr>
<tr data-pin="9"><td>9</td><td class="pin-sig">IO NRST</td><td><span class="pin-type pin-type--debug">Debug</span></td><td class="pin-level">3.3 V</td><td>IO NRST</td></tr>
<tr data-pin="10"><td>10</td><td class="pin-sig">GND</td><td><span class="pin-type pin-type--gnd">Ground</span></td><td class="pin-level">0 V</td><td>Ground</td></tr>
</tbody>
</table>
</section>
<section class="pin-sheet" id="conn-13" data-conn="13">
<p class="pin-sheet__eyebrow">13 · Top</p>
<p class="pin-sheet__title">FAN</p>
<div class="pin-sheet__facts">
<div><span>Connector</span><b>Integrated fan</b></div>
<div><span>Interface</span><b>Active cooling for the CM5</b></div>
</div>
<p class="pin-sheet__note">Built in; no user wiring.</p>
</section>
<section class="pin-sheet" id="conn-14" data-conn="14">
<p class="pin-sheet__eyebrow">14 · Top</p>
<p class="pin-sheet__title">SENSOR BOARD</p>
<div class="pin-sheet__facts">
<div><span>Connector</span><b>IMU-01 module</b></div>
<div><span>Interface</span><b>ICM-45686, BMI088, BMP581, BMM350</b></div>
</div>
<p class="pin-sheet__note">Internal module under the cover; no user wiring.</p>
</section>
<section class="pin-sheet" id="conn-15" data-conn="15">
<p class="pin-sheet__eyebrow">15 · Top · 8 positions</p>
<div class="pin-sheet__head">
<p class="pin-sheet__title">CM SWITCH</p>
<div class="pin-strip" aria-hidden="true"><span class="pin-dot pin-dot--switch pin-dot--one" data-pin="1" title="1 · Wi-Fi Disable"></span><span class="pin-dot pin-dot--switch" data-pin="2" title="2 · Bluetooth Disable"></span><span class="pin-dot pin-dot--switch" data-pin="3" title="3 · RPi Boot"></span><span class="pin-dot pin-dot--switch" data-pin="4" title="4 · EEPROM WP"></span><span class="pin-dot pin-dot--switch" data-pin="5" title="5 · Ethernet Sync"></span><span class="pin-dot pin-dot--switch" data-pin="6" title="6 · USB OTG"></span><span class="pin-dot pin-dot--switch" data-pin="7" title="7 · PMIC Enable"></span><span class="pin-dot pin-dot--switch" data-pin="8" title="8 · Power Button"></span></div>
</div>
<div class="pin-sheet__facts">
<div><span>Connector</span><b>8-position DIP switch</b></div>
<div><span>Interface</span><b>CM5 boot &amp; interface options</b></div>
</div>
<table class="pin-table">
<thead><tr><th>#</th><th>Switch</th><th>Type</th><th>Level</th><th>Function</th></tr></thead>
<tbody>
<tr data-pin="1"><td>1</td><td class="pin-sig">Wi-Fi Disable</td><td><span class="pin-type pin-type--switch">Switch</span></td><td class="pin-level">—</td><td>WiFi disable (active low)</td></tr>
<tr data-pin="2"><td>2</td><td class="pin-sig">Bluetooth Disable</td><td><span class="pin-type pin-type--switch">Switch</span></td><td class="pin-level">—</td><td>Bluetooth disable (active low)</td></tr>
<tr data-pin="3"><td>3</td><td class="pin-sig">RPi Boot</td><td><span class="pin-type pin-type--switch">Switch</span></td><td class="pin-level">—</td><td>RPi boot (eMMC boot disable)</td></tr>
<tr data-pin="4"><td>4</td><td class="pin-sig">EEPROM WP</td><td><span class="pin-type pin-type--switch">Switch</span></td><td class="pin-level">—</td><td>EEPROM write protect (active low)</td></tr>
<tr data-pin="5"><td>5</td><td class="pin-sig">Ethernet Sync</td><td><span class="pin-type pin-type--switch">Switch</span></td><td class="pin-level">—</td><td>Ethernet sync out</td></tr>
<tr data-pin="6"><td>6</td><td class="pin-sig">USB OTG</td><td><span class="pin-type pin-type--switch">Switch</span></td><td class="pin-level">—</td><td>USB OTG ID</td></tr>
<tr data-pin="7"><td>7</td><td class="pin-sig">PMIC Enable</td><td><span class="pin-type pin-type--switch">Switch</span></td><td class="pin-level">—</td><td>PMIC enable</td></tr>
<tr data-pin="8"><td>8</td><td class="pin-sig">Power Button</td><td><span class="pin-type pin-type--switch">Switch</span></td><td class="pin-level">—</td><td>Power button</td></tr>
</tbody>
</table>
</section>
<section class="pin-sheet" id="conn-16" data-conn="16">
<p class="pin-sheet__eyebrow">16 · Top · 6 pin</p>
<div class="pin-sheet__head">
<p class="pin-sheet__title">TELEM1</p>
<div class="pin-strip" aria-hidden="true"><span class="pin-dot pin-dot--power pin-dot--one" data-pin="1" title="1 · 5V"></span><span class="pin-dot pin-dot--uart" data-pin="2" title="2 · TX"></span><span class="pin-dot pin-dot--uart" data-pin="3" title="3 · RX"></span><span class="pin-dot pin-dot--uart" data-pin="4" title="4 · CTS"></span><span class="pin-dot pin-dot--uart" data-pin="5" title="5 · RTS"></span><span class="pin-dot pin-dot--gnd" data-pin="6" title="6 · GND"></span></div>
</div>
<div class="pin-sheet__facts">
<div><span>Connector</span><b>JST-GH · 6 pin</b></div>
<div><span>Interface</span><b>UART7</b></div>
</div>
<table class="pin-table">
<thead><tr><th>Pin</th><th>Signal</th><th>Type</th><th>Level</th><th>Description</th></tr></thead>
<tbody>
<tr data-pin="1"><td>1</td><td class="pin-sig">5V</td><td><span class="pin-type pin-type--power">Power</span></td><td class="pin-level">5 V</td><td>Peripheral 5V</td></tr>
<tr data-pin="2"><td>2</td><td class="pin-sig">TX</td><td><span class="pin-type pin-type--uart">UART</span></td><td class="pin-level">3.3 V</td><td>UART7 TX</td></tr>
<tr data-pin="3"><td>3</td><td class="pin-sig">RX</td><td><span class="pin-type pin-type--uart">UART</span></td><td class="pin-level">3.3 V</td><td>UART7 RX</td></tr>
<tr data-pin="4"><td>4</td><td class="pin-sig">CTS</td><td><span class="pin-type pin-type--uart">UART</span></td><td class="pin-level">3.3 V</td><td>UART7 CTS</td></tr>
<tr data-pin="5"><td>5</td><td class="pin-sig">RTS</td><td><span class="pin-type pin-type--uart">UART</span></td><td class="pin-level">3.3 V</td><td>UART7 RTS</td></tr>
<tr data-pin="6"><td>6</td><td class="pin-sig">GND</td><td><span class="pin-type pin-type--gnd">Ground</span></td><td class="pin-level">0 V</td><td>Ground</td></tr>
</tbody>
</table>
</section>
<section class="pin-sheet" id="conn-17" data-conn="17">
<p class="pin-sheet__eyebrow">17 · Top · 6 pin</p>
<div class="pin-sheet__head">
<p class="pin-sheet__title">TELEM2</p>
<div class="pin-strip" aria-hidden="true"><span class="pin-dot pin-dot--power pin-dot--one" data-pin="1" title="1 · 5V"></span><span class="pin-dot pin-dot--uart" data-pin="2" title="2 · TX"></span><span class="pin-dot pin-dot--uart" data-pin="3" title="3 · RX"></span><span class="pin-dot pin-dot--uart" data-pin="4" title="4 · CTS"></span><span class="pin-dot pin-dot--uart" data-pin="5" title="5 · RTS"></span><span class="pin-dot pin-dot--gnd" data-pin="6" title="6 · GND"></span></div>
</div>
<div class="pin-sheet__facts">
<div><span>Connector</span><b>JST-GH · 6 pin</b></div>
<div><span>Interface</span><b>UART5</b></div>
</div>
<table class="pin-table">
<thead><tr><th>Pin</th><th>Signal</th><th>Type</th><th>Level</th><th>Description</th></tr></thead>
<tbody>
<tr data-pin="1"><td>1</td><td class="pin-sig">5V</td><td><span class="pin-type pin-type--power">Power</span></td><td class="pin-level">5 V</td><td>Peripheral 5V</td></tr>
<tr data-pin="2"><td>2</td><td class="pin-sig">TX</td><td><span class="pin-type pin-type--uart">UART</span></td><td class="pin-level">3.3 V</td><td>UART5 TX</td></tr>
<tr data-pin="3"><td>3</td><td class="pin-sig">RX</td><td><span class="pin-type pin-type--uart">UART</span></td><td class="pin-level">3.3 V</td><td>UART5 RX</td></tr>
<tr data-pin="4"><td>4</td><td class="pin-sig">CTS</td><td><span class="pin-type pin-type--uart">UART</span></td><td class="pin-level">3.3 V</td><td>UART5 CTS</td></tr>
<tr data-pin="5"><td>5</td><td class="pin-sig">RTS</td><td><span class="pin-type pin-type--uart">UART</span></td><td class="pin-level">3.3 V</td><td>UART5 RTS</td></tr>
<tr data-pin="6"><td>6</td><td class="pin-sig">GND</td><td><span class="pin-type pin-type--gnd">Ground</span></td><td class="pin-level">0 V</td><td>Ground</td></tr>
</tbody>
</table>
</section>
<section class="pin-sheet" id="conn-18" data-conn="18">
<p class="pin-sheet__eyebrow">18 · Top · 6 pin</p>
<div class="pin-sheet__head">
<p class="pin-sheet__title">UART/I2C</p>
<div class="pin-strip" aria-hidden="true"><span class="pin-dot pin-dot--power pin-dot--one" data-pin="1" title="1 · 5V"></span><span class="pin-dot pin-dot--uart" data-pin="2" title="2 · TX"></span><span class="pin-dot pin-dot--uart" data-pin="3" title="3 · RX"></span><span class="pin-dot pin-dot--i2c" data-pin="4" title="4 · SCL"></span><span class="pin-dot pin-dot--i2c" data-pin="5" title="5 · SDA"></span><span class="pin-dot pin-dot--gnd" data-pin="6" title="6 · GND"></span></div>
</div>
<div class="pin-sheet__facts">
<div><span>Connector</span><b>JST-GH · 6 pin</b></div>
<div><span>Interface</span><b>UART4 / I2C3</b></div>
</div>
<table class="pin-table">
<thead><tr><th>Pin</th><th>Signal</th><th>Type</th><th>Level</th><th>Description</th></tr></thead>
<tbody>
<tr data-pin="1"><td>1</td><td class="pin-sig">5V</td><td><span class="pin-type pin-type--power">Power</span></td><td class="pin-level">5 V</td><td>Peripheral 5V</td></tr>
<tr data-pin="2"><td>2</td><td class="pin-sig">TX</td><td><span class="pin-type pin-type--uart">UART</span></td><td class="pin-level">3.3 V</td><td>UART4 TX</td></tr>
<tr data-pin="3"><td>3</td><td class="pin-sig">RX</td><td><span class="pin-type pin-type--uart">UART</span></td><td class="pin-level">3.3 V</td><td>UART4 RX</td></tr>
<tr data-pin="4"><td>4</td><td class="pin-sig">SCL</td><td><span class="pin-type pin-type--i2c">I2C</span></td><td class="pin-level">3.3 V</td><td>I2C3 SCL</td></tr>
<tr data-pin="5"><td>5</td><td class="pin-sig">SDA</td><td><span class="pin-type pin-type--i2c">I2C</span></td><td class="pin-level">3.3 V</td><td>I2C3 SDA</td></tr>
<tr data-pin="6"><td>6</td><td class="pin-sig">GND</td><td><span class="pin-type pin-type--gnd">Ground</span></td><td class="pin-level">0 V</td><td>Ground</td></tr>
</tbody>
</table>
</section>
<section class="pin-sheet" id="conn-19" data-conn="19">
<p class="pin-sheet__eyebrow">19 · Top · 6 pin</p>
<div class="pin-sheet__head">
<p class="pin-sheet__title">GPS2</p>
<div class="pin-strip" aria-hidden="true"><span class="pin-dot pin-dot--power pin-dot--one" data-pin="1" title="1 · 5V"></span><span class="pin-dot pin-dot--uart" data-pin="2" title="2 · TX"></span><span class="pin-dot pin-dot--uart" data-pin="3" title="3 · RX"></span><span class="pin-dot pin-dot--i2c" data-pin="4" title="4 · SCL"></span><span class="pin-dot pin-dot--i2c" data-pin="5" title="5 · SDA"></span><span class="pin-dot pin-dot--gnd" data-pin="6" title="6 · GND"></span></div>
</div>
<div class="pin-sheet__facts">
<div><span>Connector</span><b>JST-GH · 6 pin</b></div>
<div><span>Interface</span><b>UART8 / I2C2</b></div>
</div>
<table class="pin-table">
<thead><tr><th>Pin</th><th>Signal</th><th>Type</th><th>Level</th><th>Description</th></tr></thead>
<tbody>
<tr data-pin="1"><td>1</td><td class="pin-sig">5V</td><td><span class="pin-type pin-type--power">Power</span></td><td class="pin-level">5 V</td><td>Peripheral 5V</td></tr>
<tr data-pin="2"><td>2</td><td class="pin-sig">TX</td><td><span class="pin-type pin-type--uart">UART</span></td><td class="pin-level">3.3 V</td><td>UART8 TX</td></tr>
<tr data-pin="3"><td>3</td><td class="pin-sig">RX</td><td><span class="pin-type pin-type--uart">UART</span></td><td class="pin-level">3.3 V</td><td>UART8 RX</td></tr>
<tr data-pin="4"><td>4</td><td class="pin-sig">SCL</td><td><span class="pin-type pin-type--i2c">I2C</span></td><td class="pin-level">3.3 V</td><td>I2C2 SCL</td></tr>
<tr data-pin="5"><td>5</td><td class="pin-sig">SDA</td><td><span class="pin-type pin-type--i2c">I2C</span></td><td class="pin-level">3.3 V</td><td>I2C2 SDA</td></tr>
<tr data-pin="6"><td>6</td><td class="pin-sig">GND</td><td><span class="pin-type pin-type--gnd">Ground</span></td><td class="pin-level">0 V</td><td>Ground</td></tr>
</tbody>
</table>
</section>
<section class="pin-sheet" id="conn-20" data-conn="20">
<p class="pin-sheet__eyebrow">20 · Top · 4 pin</p>
<div class="pin-sheet__head">
<p class="pin-sheet__title">I2C2</p>
<div class="pin-strip" aria-hidden="true"><span class="pin-dot pin-dot--power pin-dot--one" data-pin="1" title="1 · 5V"></span><span class="pin-dot pin-dot--i2c" data-pin="2" title="2 · SCL"></span><span class="pin-dot pin-dot--i2c" data-pin="3" title="3 · SDA"></span><span class="pin-dot pin-dot--gnd" data-pin="4" title="4 · GND"></span></div>
</div>
<div class="pin-sheet__facts">
<div><span>Connector</span><b>JST-GH · 4 pin</b></div>
<div><span>Interface</span><b>I2C2</b></div>
</div>
<table class="pin-table">
<thead><tr><th>Pin</th><th>Signal</th><th>Type</th><th>Level</th><th>Description</th></tr></thead>
<tbody>
<tr data-pin="1"><td>1</td><td class="pin-sig">5V</td><td><span class="pin-type pin-type--power">Power</span></td><td class="pin-level">5 V</td><td>Peripheral 5V</td></tr>
<tr data-pin="2"><td>2</td><td class="pin-sig">SCL</td><td><span class="pin-type pin-type--i2c">I2C</span></td><td class="pin-level">3.3 V</td><td>I2C2 SCL</td></tr>
<tr data-pin="3"><td>3</td><td class="pin-sig">SDA</td><td><span class="pin-type pin-type--i2c">I2C</span></td><td class="pin-level">3.3 V</td><td>I2C2 SDA</td></tr>
<tr data-pin="4"><td>4</td><td class="pin-sig">GND</td><td><span class="pin-type pin-type--gnd">Ground</span></td><td class="pin-level">0 V</td><td>Ground</td></tr>
</tbody>
</table>
</section>
<section class="pin-sheet" id="conn-21" data-conn="21">
<p class="pin-sheet__eyebrow">21 · Top · 4 pin</p>
<div class="pin-sheet__head">
<p class="pin-sheet__title">CAN 1</p>
<div class="pin-strip" aria-hidden="true"><span class="pin-dot pin-dot--power pin-dot--one" data-pin="1" title="1 · 5V"></span><span class="pin-dot pin-dot--can" data-pin="2" title="2 · CAN-H"></span><span class="pin-dot pin-dot--can" data-pin="3" title="3 · CAN-L"></span><span class="pin-dot pin-dot--gnd" data-pin="4" title="4 · GND"></span></div>
</div>
<div class="pin-sheet__facts">
<div><span>Connector</span><b>JST-GH · 4 pin</b></div>
<div><span>Interface</span><b>FMU CAN</b></div>
</div>
<table class="pin-table">
<thead><tr><th>Pin</th><th>Signal</th><th>Type</th><th>Level</th><th>Description</th></tr></thead>
<tbody>
<tr data-pin="1"><td>1</td><td class="pin-sig">5V</td><td><span class="pin-type pin-type--power">Power</span></td><td class="pin-level">5 V</td><td>Peripheral 5V</td></tr>
<tr data-pin="2"><td>2</td><td class="pin-sig">CAN-H</td><td><span class="pin-type pin-type--can">CAN</span></td><td class="pin-level">3.3 V</td><td>CAN High</td></tr>
<tr data-pin="3"><td>3</td><td class="pin-sig">CAN-L</td><td><span class="pin-type pin-type--can">CAN</span></td><td class="pin-level">3.3 V</td><td>CAN Low</td></tr>
<tr data-pin="4"><td>4</td><td class="pin-sig">GND</td><td><span class="pin-type pin-type--gnd">Ground</span></td><td class="pin-level">0 V</td><td>Ground</td></tr>
</tbody>
</table>
</section>
<section class="pin-sheet" id="conn-22" data-conn="22">
<p class="pin-sheet__eyebrow">22 · Top · 10 pin</p>
<div class="pin-sheet__head">
<p class="pin-sheet__title">GPS1</p>
<div class="pin-strip" aria-hidden="true"><span class="pin-dot pin-dot--power pin-dot--one" data-pin="1" title="1 · 5V"></span><span class="pin-dot pin-dot--uart" data-pin="2" title="2 · TX"></span><span class="pin-dot pin-dot--uart" data-pin="3" title="3 · RX"></span><span class="pin-dot pin-dot--i2c" data-pin="4" title="4 · SCL"></span><span class="pin-dot pin-dot--i2c" data-pin="5" title="5 · SDA"></span><span class="pin-dot pin-dot--gpio" data-pin="6" title="6 · SAFETY SW IN"></span><span class="pin-dot pin-dot--gpio" data-pin="7" title="7 · SAFETY LED"></span><span class="pin-dot pin-dot--power" data-pin="8" title="8 · FC 3.3V"></span><span class="pin-dot pin-dot--gpio" data-pin="9" title="9 · BUZZER(-)"></span><span class="pin-dot pin-dot--gnd" data-pin="10" title="10 · GND"></span></div>
</div>
<div class="pin-sheet__facts">
<div><span>Connector</span><b>JST-GH · 10 pin</b></div>
<div><span>Interface</span><b>USART1 / I2C1</b></div>
</div>
<table class="pin-table">
<thead><tr><th>Pin</th><th>Signal</th><th>Type</th><th>Level</th><th>Description</th></tr></thead>
<tbody>
<tr data-pin="1"><td>1</td><td class="pin-sig">5V</td><td><span class="pin-type pin-type--power">Power</span></td><td class="pin-level">5 V</td><td>Peripheral 5V</td></tr>
<tr data-pin="2"><td>2</td><td class="pin-sig">TX</td><td><span class="pin-type pin-type--uart">UART</span></td><td class="pin-level">3.3 V</td><td>USART1 TX</td></tr>
<tr data-pin="3"><td>3</td><td class="pin-sig">RX</td><td><span class="pin-type pin-type--uart">UART</span></td><td class="pin-level">3.3 V</td><td>USART1 RX</td></tr>
<tr data-pin="4"><td>4</td><td class="pin-sig">SCL</td><td><span class="pin-type pin-type--i2c">I2C</span></td><td class="pin-level">3.3 V</td><td>I2C1 SCL</td></tr>
<tr data-pin="5"><td>5</td><td class="pin-sig">SDA</td><td><span class="pin-type pin-type--i2c">I2C</span></td><td class="pin-level">3.3 V</td><td>I2C1 SDA</td></tr>
<tr data-pin="6"><td>6</td><td class="pin-sig">SAFETY SW IN</td><td><span class="pin-type pin-type--gpio">GPIO</span></td><td class="pin-level">3.3 V</td><td>Safety Switch In</td></tr>
<tr data-pin="7"><td>7</td><td class="pin-sig">SAFETY LED</td><td><span class="pin-type pin-type--gpio">GPIO</span></td><td class="pin-level">3.3 V</td><td>Safety LED Out</td></tr>
<tr data-pin="8"><td>8</td><td class="pin-sig">FC 3.3V</td><td><span class="pin-type pin-type--power">Power</span></td><td class="pin-level">3.3 V</td><td>FMU 3.3V</td></tr>
<tr data-pin="9"><td>9</td><td class="pin-sig">BUZZER(-)</td><td><span class="pin-type pin-type--gpio">GPIO</span></td><td class="pin-level">3.3 V</td><td>Buzzer (−)</td></tr>
<tr data-pin="10"><td>10</td><td class="pin-sig">GND</td><td><span class="pin-type pin-type--gnd">Ground</span></td><td class="pin-level">0 V</td><td>Ground</td></tr>
</tbody>
</table>
</section>
<section class="pin-sheet" id="conn-23" data-conn="23">
<p class="pin-sheet__eyebrow">23 · Top · 5 pin</p>
<div class="pin-sheet__head">
<p class="pin-sheet__title">PPM/SBUS RC</p>
<div class="pin-strip" aria-hidden="true"><span class="pin-dot pin-dot--power pin-dot--one" data-pin="1" title="1 · 5V"></span><span class="pin-dot pin-dot--rc" data-pin="2" title="2 · RC IN"></span><span class="pin-dot pin-dot--nc" data-pin="3" title="3 · NC"></span><span class="pin-dot pin-dot--rc" data-pin="4" title="4 · RC OUT"></span><span class="pin-dot pin-dot--gnd" data-pin="5" title="5 · GND"></span></div>
</div>
<div class="pin-sheet__facts">
<div><span>Connector</span><b>JST-GH · 5 pin</b></div>
<div><span>Interface</span><b>RC input</b></div>
</div>
<table class="pin-table">
<thead><tr><th>Pin</th><th>Signal</th><th>Type</th><th>Level</th><th>Description</th></tr></thead>
<tbody>
<tr data-pin="1"><td>1</td><td class="pin-sig">5V</td><td><span class="pin-type pin-type--power">Power</span></td><td class="pin-level">5 V</td><td>Peripheral 5V</td></tr>
<tr data-pin="2"><td>2</td><td class="pin-sig">RC IN</td><td><span class="pin-type pin-type--rc">RC</span></td><td class="pin-level">3.3 V</td><td>PPM / SBUS Input</td></tr>
<tr data-pin="3"><td>3</td><td class="pin-sig">NC</td><td><span class="pin-type pin-type--nc">NC</span></td><td class="pin-level">—</td><td>Not connected</td></tr>
<tr data-pin="4"><td>4</td><td class="pin-sig">RC OUT</td><td><span class="pin-type pin-type--rc">RC</span></td><td class="pin-level">3.3 V</td><td>RSSI In / SBUS Out</td></tr>
<tr data-pin="5"><td>5</td><td class="pin-sig">GND</td><td><span class="pin-type pin-type--gnd">Ground</span></td><td class="pin-level">0 V</td><td>Ground</td></tr>
</tbody>
</table>
</section>
<section class="pin-sheet" id="conn-24" data-conn="24">
<p class="pin-sheet__eyebrow">24 · Top · 11 pin</p>
<div class="pin-sheet__head">
<p class="pin-sheet__title">SPI</p>
<div class="pin-strip" aria-hidden="true"><span class="pin-dot pin-dot--power pin-dot--one" data-pin="1" title="1 · 5V"></span><span class="pin-dot pin-dot--spi" data-pin="2" title="2 · SCK"></span><span class="pin-dot pin-dot--spi" data-pin="3" title="3 · MISO(RX)"></span><span class="pin-dot pin-dot--spi" data-pin="4" title="4 · MOSI(TX)"></span><span class="pin-dot pin-dot--spi" data-pin="5" title="5 · NCS-1"></span><span class="pin-dot pin-dot--spi" data-pin="6" title="6 · NCS-2"></span><span class="pin-dot pin-dot--spi" data-pin="7" title="7 · SPI SYNC"></span><span class="pin-dot pin-dot--spi" data-pin="8" title="8 · DRDY-1"></span><span class="pin-dot pin-dot--spi" data-pin="9" title="9 · DRDY-2"></span><span class="pin-dot pin-dot--spi" data-pin="10" title="10 · SPI NRST"></span><span class="pin-dot pin-dot--gnd" data-pin="11" title="11 · GND"></span></div>
</div>
<div class="pin-sheet__facts">
<div><span>Connector</span><b>JST-GH · 11 pin</b></div>
<div><span>Interface</span><b>SPI6</b></div>
</div>
<table class="pin-table">
<thead><tr><th>Pin</th><th>Signal</th><th>Type</th><th>Level</th><th>Description</th></tr></thead>
<tbody>
<tr data-pin="1"><td>1</td><td class="pin-sig">5V</td><td><span class="pin-type pin-type--power">Power</span></td><td class="pin-level">5 V</td><td>Peripheral 5V</td></tr>
<tr data-pin="2"><td>2</td><td class="pin-sig">SCK</td><td><span class="pin-type pin-type--spi">SPI</span></td><td class="pin-level">3.3 V</td><td>SPI6 SCK</td></tr>
<tr data-pin="3"><td>3</td><td class="pin-sig">MISO(RX)</td><td><span class="pin-type pin-type--spi">SPI</span></td><td class="pin-level">3.3 V</td><td>SPI6 MISO (RX)</td></tr>
<tr data-pin="4"><td>4</td><td class="pin-sig">MOSI(TX)</td><td><span class="pin-type pin-type--spi">SPI</span></td><td class="pin-level">3.3 V</td><td>SPI6 MOSI (TX)</td></tr>
<tr data-pin="5"><td>5</td><td class="pin-sig">NCS-1</td><td><span class="pin-type pin-type--spi">SPI</span></td><td class="pin-level">3.3 V</td><td>SPI6 NCS-1</td></tr>
<tr data-pin="6"><td>6</td><td class="pin-sig">NCS-2</td><td><span class="pin-type pin-type--spi">SPI</span></td><td class="pin-level">3.3 V</td><td>SPI6 NCS-2</td></tr>
<tr data-pin="7"><td>7</td><td class="pin-sig">SPI SYNC</td><td><span class="pin-type pin-type--spi">SPI</span></td><td class="pin-level">3.3 V</td><td>SPIX Sync</td></tr>
<tr data-pin="8"><td>8</td><td class="pin-sig">DRDY-1</td><td><span class="pin-type pin-type--spi">SPI</span></td><td class="pin-level">3.3 V</td><td>SPI6 DRDY-1</td></tr>
<tr data-pin="9"><td>9</td><td class="pin-sig">DRDY-2</td><td><span class="pin-type pin-type--spi">SPI</span></td><td class="pin-level">3.3 V</td><td>SPI6 DRDY-2</td></tr>
<tr data-pin="10"><td>10</td><td class="pin-sig">SPI NRST</td><td><span class="pin-type pin-type--spi">SPI</span></td><td class="pin-level">3.3 V</td><td>SPI6 NRST</td></tr>
<tr data-pin="11"><td>11</td><td class="pin-sig">GND</td><td><span class="pin-type pin-type--gnd">Ground</span></td><td class="pin-level">0 V</td><td>Ground</td></tr>
</tbody>
</table>
</section>
<section class="pin-sheet" id="conn-25" data-conn="25">
<p class="pin-sheet__eyebrow">25 · Top · 10 pin</p>
<div class="pin-sheet__head">
<p class="pin-sheet__title">I/O PWM OUT</p>
<div class="pin-strip" aria-hidden="true"><span class="pin-dot pin-dot--power pin-dot--one" data-pin="1" title="1 · VDD SERVO"></span><span class="pin-dot pin-dot--pwm" data-pin="2" title="2 · IO CH-1"></span><span class="pin-dot pin-dot--pwm" data-pin="3" title="3 · IO CH-2"></span><span class="pin-dot pin-dot--pwm" data-pin="4" title="4 · IO CH-3"></span><span class="pin-dot pin-dot--pwm" data-pin="5" title="5 · IO CH-4"></span><span class="pin-dot pin-dot--pwm" data-pin="6" title="6 · IO CH-5"></span><span class="pin-dot pin-dot--pwm" data-pin="7" title="7 · IO CH-6"></span><span class="pin-dot pin-dot--pwm" data-pin="8" title="8 · IO CH-7"></span><span class="pin-dot pin-dot--pwm" data-pin="9" title="9 · IO CH-8"></span><span class="pin-dot pin-dot--gnd" data-pin="10" title="10 · GND"></span></div>
</div>
<div class="pin-sheet__facts">
<div><span>Connector</span><b>JST-GH · 10 pin</b></div>
<div><span>Interface</span><b>IO co-processor</b></div>
</div>
<table class="pin-table">
<thead><tr><th>Pin</th><th>Signal</th><th>Type</th><th>Level</th><th>Description</th></tr></thead>
<tbody>
<tr data-pin="1"><td>1</td><td class="pin-sig">VDD SERVO</td><td><span class="pin-type pin-type--power">Power</span></td><td class="pin-level">0-16 V</td><td>VDD Servo Sens</td></tr>
<tr data-pin="2"><td>2</td><td class="pin-sig">IO CH-1</td><td><span class="pin-type pin-type--pwm">PWM</span></td><td class="pin-level">3.3 V</td><td>IO PWM CH1</td></tr>
<tr data-pin="3"><td>3</td><td class="pin-sig">IO CH-2</td><td><span class="pin-type pin-type--pwm">PWM</span></td><td class="pin-level">3.3 V</td><td>IO PWM CH2</td></tr>
<tr data-pin="4"><td>4</td><td class="pin-sig">IO CH-3</td><td><span class="pin-type pin-type--pwm">PWM</span></td><td class="pin-level">3.3 V</td><td>IO PWM CH3</td></tr>
<tr data-pin="5"><td>5</td><td class="pin-sig">IO CH-4</td><td><span class="pin-type pin-type--pwm">PWM</span></td><td class="pin-level">3.3 V</td><td>IO PWM CH4</td></tr>
<tr data-pin="6"><td>6</td><td class="pin-sig">IO CH-5</td><td><span class="pin-type pin-type--pwm">PWM</span></td><td class="pin-level">3.3 V</td><td>IO PWM CH5</td></tr>
<tr data-pin="7"><td>7</td><td class="pin-sig">IO CH-6</td><td><span class="pin-type pin-type--pwm">PWM</span></td><td class="pin-level">3.3 V</td><td>IO PWM CH6</td></tr>
<tr data-pin="8"><td>8</td><td class="pin-sig">IO CH-7</td><td><span class="pin-type pin-type--pwm">PWM</span></td><td class="pin-level">3.3 V</td><td>IO PWM CH7</td></tr>
<tr data-pin="9"><td>9</td><td class="pin-sig">IO CH-8</td><td><span class="pin-type pin-type--pwm">PWM</span></td><td class="pin-level">3.3 V</td><td>IO PWM CH8</td></tr>
<tr data-pin="10"><td>10</td><td class="pin-sig">GND</td><td><span class="pin-type pin-type--gnd">Ground</span></td><td class="pin-level">0 V</td><td>Ground</td></tr>
</tbody>
</table>
</section>
<section class="pin-sheet" id="conn-26" data-conn="26">
<p class="pin-sheet__eyebrow">26 · Top · 10 pin</p>
<div class="pin-sheet__head">
<p class="pin-sheet__title">FMU PWM OUT</p>
<div class="pin-strip" aria-hidden="true"><span class="pin-dot pin-dot--power pin-dot--one" data-pin="1" title="1 · VDD SERVO"></span><span class="pin-dot pin-dot--pwm" data-pin="2" title="2 · FMU CH-1"></span><span class="pin-dot pin-dot--pwm" data-pin="3" title="3 · FMU CH-2"></span><span class="pin-dot pin-dot--pwm" data-pin="4" title="4 · FMU CH-3"></span><span class="pin-dot pin-dot--pwm" data-pin="5" title="5 · FMU CH-4"></span><span class="pin-dot pin-dot--pwm" data-pin="6" title="6 · FMU CH-5"></span><span class="pin-dot pin-dot--pwm" data-pin="7" title="7 · FMU CH-6"></span><span class="pin-dot pin-dot--pwm" data-pin="8" title="8 · FMU CH-7"></span><span class="pin-dot pin-dot--pwm" data-pin="9" title="9 · FMU CH-8"></span><span class="pin-dot pin-dot--gnd" data-pin="10" title="10 · GND"></span></div>
</div>
<div class="pin-sheet__facts">
<div><span>Connector</span><b>JST-GH · 10 pin</b></div>
<div><span>Interface</span><b>FMU</b></div>
</div>
<table class="pin-table">
<thead><tr><th>Pin</th><th>Signal</th><th>Type</th><th>Level</th><th>Description</th></tr></thead>
<tbody>
<tr data-pin="1"><td>1</td><td class="pin-sig">VDD SERVO</td><td><span class="pin-type pin-type--power">Power</span></td><td class="pin-level">0-16 V</td><td>VDD Servo Sens</td></tr>
<tr data-pin="2"><td>2</td><td class="pin-sig">FMU CH-1</td><td><span class="pin-type pin-type--pwm">PWM</span></td><td class="pin-level">3.3 V</td><td>FMU PWM CH1</td></tr>
<tr data-pin="3"><td>3</td><td class="pin-sig">FMU CH-2</td><td><span class="pin-type pin-type--pwm">PWM</span></td><td class="pin-level">3.3 V</td><td>FMU PWM CH2</td></tr>
<tr data-pin="4"><td>4</td><td class="pin-sig">FMU CH-3</td><td><span class="pin-type pin-type--pwm">PWM</span></td><td class="pin-level">3.3 V</td><td>FMU PWM CH3</td></tr>
<tr data-pin="5"><td>5</td><td class="pin-sig">FMU CH-4</td><td><span class="pin-type pin-type--pwm">PWM</span></td><td class="pin-level">3.3 V</td><td>FMU PWM CH4</td></tr>
<tr data-pin="6"><td>6</td><td class="pin-sig">FMU CH-5</td><td><span class="pin-type pin-type--pwm">PWM</span></td><td class="pin-level">3.3 V</td><td>FMU PWM CH5</td></tr>
<tr data-pin="7"><td>7</td><td class="pin-sig">FMU CH-6</td><td><span class="pin-type pin-type--pwm">PWM</span></td><td class="pin-level">3.3 V</td><td>FMU PWM CH6</td></tr>
<tr data-pin="8"><td>8</td><td class="pin-sig">FMU CH-7</td><td><span class="pin-type pin-type--pwm">PWM</span></td><td class="pin-level">3.3 V</td><td>FMU PWM CH7</td></tr>
<tr data-pin="9"><td>9</td><td class="pin-sig">FMU CH-8</td><td><span class="pin-type pin-type--pwm">PWM</span></td><td class="pin-level">3.3 V</td><td>FMU PWM CH8</td></tr>
<tr data-pin="10"><td>10</td><td class="pin-sig">GND</td><td><span class="pin-type pin-type--gnd">Ground</span></td><td class="pin-level">0 V</td><td>Ground</td></tr>
</tbody>
</table>
</section>
<section class="pin-sheet" id="conn-27" data-conn="27">
<p class="pin-sheet__eyebrow">27 · Right side</p>
<p class="pin-sheet__title">PWR BUT</p>
<div class="pin-sheet__facts">
<div><span>Connector</span><b>Push button</b></div>
<div><span>Interface</span><b>CM5 power button</b></div>
</div>
<p class="pin-sheet__note">Standard interface; no user wiring.</p>
</section>
<section class="pin-sheet" id="conn-28" data-conn="28">
<p class="pin-sheet__eyebrow">28 · Right side</p>
<p class="pin-sheet__title">PX SD CARD</p>
<div class="pin-sheet__facts">
<div><span>Connector</span><b>microSD</b></div>
<div><span>Interface</span><b>FMU logging</b></div>
</div>
<p class="pin-sheet__note">Standard interface; no user wiring.</p>
</section>
<section class="pin-sheet" id="conn-29" data-conn="29">
<p class="pin-sheet__eyebrow">29 · Right side · 6 pin</p>
<div class="pin-sheet__head">
<p class="pin-sheet__title">CM I2C</p>
<div class="pin-strip" aria-hidden="true"><span class="pin-dot pin-dot--power pin-dot--one" data-pin="1" title="1 · 5V"></span><span class="pin-dot pin-dot--i2c" data-pin="2" title="2 · SCL(1)"></span><span class="pin-dot pin-dot--i2c" data-pin="3" title="3 · SDA(1)"></span><span class="pin-dot pin-dot--i2c" data-pin="4" title="4 · SCL(2)"></span><span class="pin-dot pin-dot--i2c" data-pin="5" title="5 · SDA(2)"></span><span class="pin-dot pin-dot--gnd" data-pin="6" title="6 · GND"></span></div>
</div>
<div class="pin-sheet__facts">
<div><span>Connector</span><b>JST-GH · 6 pin</b></div>
<div><span>Interface</span><b>I2C1 / I2C3</b></div>
</div>
<table class="pin-table">
<thead><tr><th>Pin</th><th>Signal</th><th>Type</th><th>Level</th><th>Description</th></tr></thead>
<tbody>
<tr data-pin="1"><td>1</td><td class="pin-sig">5V</td><td><span class="pin-type pin-type--power">Power</span></td><td class="pin-level">5 V</td><td>System 5V</td></tr>
<tr data-pin="2"><td>2</td><td class="pin-sig">SCL(1)</td><td><span class="pin-type pin-type--i2c">I2C</span></td><td class="pin-level">3.3 V</td><td>CM5 I2C1 SCL</td></tr>
<tr data-pin="3"><td>3</td><td class="pin-sig">SDA(1)</td><td><span class="pin-type pin-type--i2c">I2C</span></td><td class="pin-level">3.3 V</td><td>CM5 I2C1 SDA</td></tr>
<tr data-pin="4"><td>4</td><td class="pin-sig">SCL(2)</td><td><span class="pin-type pin-type--i2c">I2C</span></td><td class="pin-level">3.3 V</td><td>CM5 I2C3 SCL</td></tr>
<tr data-pin="5"><td>5</td><td class="pin-sig">SDA(2)</td><td><span class="pin-type pin-type--i2c">I2C</span></td><td class="pin-level">3.3 V</td><td>CM5 I2C3 SDA</td></tr>
<tr data-pin="6"><td>6</td><td class="pin-sig">GND</td><td><span class="pin-type pin-type--gnd">Ground</span></td><td class="pin-level">0 V</td><td>Ground</td></tr>
</tbody>
</table>
</section>
<section class="pin-sheet" id="conn-30" data-conn="30">
<p class="pin-sheet__eyebrow">30 · Right side · 4 pin</p>
<div class="pin-sheet__head">
<p class="pin-sheet__title">CM FAN</p>
<div class="pin-strip" aria-hidden="true"><span class="pin-dot pin-dot--power pin-dot--one" data-pin="1" title="1 · 5V"></span><span class="pin-dot pin-dot--pwm" data-pin="2" title="2 · PWM"></span><span class="pin-dot pin-dot--gnd" data-pin="3" title="3 · GND"></span><span class="pin-dot pin-dot--pwm" data-pin="4" title="4 · TACHO"></span></div>
</div>
<div class="pin-sheet__facts">
<div><span>Connector</span><b>JST-SH · 4 pin</b></div>
<div><span>Interface</span><b>PWM fan</b></div>
</div>
<table class="pin-table">
<thead><tr><th>Pin</th><th>Signal</th><th>Type</th><th>Level</th><th>Description</th></tr></thead>
<tbody>
<tr data-pin="1"><td>1</td><td class="pin-sig">5V</td><td><span class="pin-type pin-type--power">Power</span></td><td class="pin-level">5 V</td><td>System 5V</td></tr>
<tr data-pin="2"><td>2</td><td class="pin-sig">PWM</td><td><span class="pin-type pin-type--pwm">PWM</span></td><td class="pin-level">3.3 V</td><td>Fan PWM</td></tr>
<tr data-pin="3"><td>3</td><td class="pin-sig">GND</td><td><span class="pin-type pin-type--gnd">Ground</span></td><td class="pin-level">0 V</td><td>Gnd</td></tr>
<tr data-pin="4"><td>4</td><td class="pin-sig">TACHO</td><td><span class="pin-type pin-type--pwm">PWM</span></td><td class="pin-level">3.3 V</td><td>Fan Tacho</td></tr>
</tbody>
</table>
</section>
<section class="pin-sheet" id="conn-31" data-conn="31">
<p class="pin-sheet__eyebrow">31 · Right side · 10 pin</p>
<div class="pin-sheet__head">
<p class="pin-sheet__title">CM GPIO / UART</p>
<div class="pin-strip" aria-hidden="true"><span class="pin-dot pin-dot--power pin-dot--one" data-pin="1" title="1 · 5V"></span><span class="pin-dot pin-dot--gpio" data-pin="2" title="2 · CM5 GPIO22"></span><span class="pin-dot pin-dot--gpio" data-pin="3" title="3 · CM5 GPIO23"></span><span class="pin-dot pin-dot--gpio" data-pin="4" title="4 · CM5 GPIO24"></span><span class="pin-dot pin-dot--gpio" data-pin="5" title="5 · CM5 GPIO25"></span><span class="pin-dot pin-dot--gpio" data-pin="6" title="6 · CM5 GPIO26"></span><span class="pin-dot pin-dot--gpio" data-pin="7" title="7 · CM5 GPIO27"></span><span class="pin-dot pin-dot--uart" data-pin="8" title="8 · TX"></span><span class="pin-dot pin-dot--uart" data-pin="9" title="9 · RX"></span><span class="pin-dot pin-dot--gnd" data-pin="10" title="10 · GND"></span></div>
</div>
<div class="pin-sheet__facts">
<div><span>Connector</span><b>JST-GH · 10 pin</b></div>
<div><span>Interface</span><b>GPIO / UART2</b></div>
</div>
<table class="pin-table">
<thead><tr><th>Pin</th><th>Signal</th><th>Type</th><th>Level</th><th>Description</th></tr></thead>
<tbody>
<tr data-pin="1"><td>1</td><td class="pin-sig">5V</td><td><span class="pin-type pin-type--power">Power</span></td><td class="pin-level">5 V</td><td>System 5V</td></tr>
<tr data-pin="2"><td>2</td><td class="pin-sig">CM5 GPIO22</td><td><span class="pin-type pin-type--gpio">GPIO</span></td><td class="pin-level">3.3 V</td><td>CM5 GPIO22</td></tr>
<tr data-pin="3"><td>3</td><td class="pin-sig">CM5 GPIO23</td><td><span class="pin-type pin-type--gpio">GPIO</span></td><td class="pin-level">3.3 V</td><td>CM5 GPIO23</td></tr>
<tr data-pin="4"><td>4</td><td class="pin-sig">CM5 GPIO24</td><td><span class="pin-type pin-type--gpio">GPIO</span></td><td class="pin-level">3.3 V</td><td>CM5 GPIO24</td></tr>
<tr data-pin="5"><td>5</td><td class="pin-sig">CM5 GPIO25</td><td><span class="pin-type pin-type--gpio">GPIO</span></td><td class="pin-level">3.3 V</td><td>CM5 GPIO25</td></tr>
<tr data-pin="6"><td>6</td><td class="pin-sig">CM5 GPIO26</td><td><span class="pin-type pin-type--gpio">GPIO</span></td><td class="pin-level">3.3 V</td><td>CM5 GPIO26</td></tr>
<tr data-pin="7"><td>7</td><td class="pin-sig">CM5 GPIO27</td><td><span class="pin-type pin-type--gpio">GPIO</span></td><td class="pin-level">3.3 V</td><td>CM5 GPIO27</td></tr>
<tr data-pin="8"><td>8</td><td class="pin-sig">TX</td><td><span class="pin-type pin-type--uart">UART</span></td><td class="pin-level">3.3 V</td><td>CM5 UART2 TX</td></tr>
<tr data-pin="9"><td>9</td><td class="pin-sig">RX</td><td><span class="pin-type pin-type--uart">UART</span></td><td class="pin-level">3.3 V</td><td>CM5 UART2 RX</td></tr>
<tr data-pin="10"><td>10</td><td class="pin-sig">GND</td><td><span class="pin-type pin-type--gnd">Ground</span></td><td class="pin-level">0 V</td><td>Ground</td></tr>
</tbody>
</table>
</section>
<section class="pin-sheet" id="conn-32" data-conn="32">
<p class="pin-sheet__eyebrow">32 · Right side · 10 pin</p>
<div class="pin-sheet__head">
<p class="pin-sheet__title">CM SPI / PWM</p>
<div class="pin-strip" aria-hidden="true"><span class="pin-dot pin-dot--power pin-dot--one" data-pin="1" title="1 · 5V"></span><span class="pin-dot pin-dot--spi" data-pin="2" title="2 · SCK"></span><span class="pin-dot pin-dot--spi" data-pin="3" title="3 · MISO(RX)"></span><span class="pin-dot pin-dot--spi" data-pin="4" title="4 · MOSI(TX)"></span><span class="pin-dot pin-dot--spi" data-pin="5" title="5 · CS"></span><span class="pin-dot pin-dot--pwm" data-pin="6" title="6 · CM5 CH1"></span><span class="pin-dot pin-dot--pwm" data-pin="7" title="7 · CM5 CH2"></span><span class="pin-dot pin-dot--pwm" data-pin="8" title="8 · CM5 CH3"></span><span class="pin-dot pin-dot--pwm" data-pin="9" title="9 · CM5 CH4"></span><span class="pin-dot pin-dot--gnd" data-pin="10" title="10 · GND"></span></div>
</div>
<div class="pin-sheet__facts">
<div><span>Connector</span><b>JST-GH · 10 pin</b></div>
<div><span>Interface</span><b>SPI1 + PWM</b></div>
</div>
<table class="pin-table">
<thead><tr><th>Pin</th><th>Signal</th><th>Type</th><th>Level</th><th>Description</th></tr></thead>
<tbody>
<tr data-pin="1"><td>1</td><td class="pin-sig">5V</td><td><span class="pin-type pin-type--power">Power</span></td><td class="pin-level">5 V</td><td>System 5V</td></tr>
<tr data-pin="2"><td>2</td><td class="pin-sig">SCK</td><td><span class="pin-type pin-type--spi">SPI</span></td><td class="pin-level">3.3 V</td><td>CM5 SPI1 SCLK</td></tr>
<tr data-pin="3"><td>3</td><td class="pin-sig">MISO(RX)</td><td><span class="pin-type pin-type--spi">SPI</span></td><td class="pin-level">3.3 V</td><td>CM5 SPI1 SIO1 (MISO)</td></tr>
<tr data-pin="4"><td>4</td><td class="pin-sig">MOSI(TX)</td><td><span class="pin-type pin-type--spi">SPI</span></td><td class="pin-level">3.3 V</td><td>CM5 SPI1 SIO0 (MOSI)</td></tr>
<tr data-pin="5"><td>5</td><td class="pin-sig">CS</td><td><span class="pin-type pin-type--spi">SPI</span></td><td class="pin-level">3.3 V</td><td>CM5 SPI1 CS1</td></tr>
<tr data-pin="6"><td>6</td><td class="pin-sig">CM5 CH1</td><td><span class="pin-type pin-type--pwm">PWM</span></td><td class="pin-level">3.3 V</td><td>CM5 PWM CH1</td></tr>
<tr data-pin="7"><td>7</td><td class="pin-sig">CM5 CH2</td><td><span class="pin-type pin-type--pwm">PWM</span></td><td class="pin-level">3.3 V</td><td>CM5 PWM CH2</td></tr>
<tr data-pin="8"><td>8</td><td class="pin-sig">CM5 CH3</td><td><span class="pin-type pin-type--pwm">PWM</span></td><td class="pin-level">3.3 V</td><td>CM5 PWM CH3</td></tr>
<tr data-pin="9"><td>9</td><td class="pin-sig">CM5 CH4</td><td><span class="pin-type pin-type--pwm">PWM</span></td><td class="pin-level">3.3 V</td><td>CM5 PWM CH4</td></tr>
<tr data-pin="10"><td>10</td><td class="pin-sig">GND</td><td><span class="pin-type pin-type--gnd">Ground</span></td><td class="pin-level">0 V</td><td>Ground</td></tr>
</tbody>
</table>
</section>
<section class="pin-sheet" id="conn-33" data-conn="33">
<p class="pin-sheet__eyebrow">33 · Back end · 4 pin</p>
<div class="pin-sheet__head">
<p class="pin-sheet__title">CAN 2 / CM CAN</p>
<div class="pin-strip" aria-hidden="true"><span class="pin-dot pin-dot--power pin-dot--one" data-pin="1" title="1 · 5V"></span><span class="pin-dot pin-dot--can" data-pin="2" title="2 · CAN-H"></span><span class="pin-dot pin-dot--can" data-pin="3" title="3 · CAN-L"></span><span class="pin-dot pin-dot--gnd" data-pin="4" title="4 · GND"></span></div>
</div>
<div class="pin-sheet__facts">
<div><span>Connector</span><b>JST-GH · 4 pin</b></div>
<div><span>Interface</span><b>FMU CAN2 · CM5 CAN (MCP2515 on SPI1-CS0)</b></div>
</div>
<table class="pin-table">
<thead><tr><th>Pin</th><th>Signal</th><th>Type</th><th>Level</th><th>Description</th></tr></thead>
<tbody>
<tr data-pin="1"><td>1</td><td class="pin-sig">5V</td><td><span class="pin-type pin-type--power">Power</span></td><td class="pin-level">5 V</td><td>Peripheral 5V</td></tr>
<tr data-pin="2"><td>2</td><td class="pin-sig">CAN-H</td><td><span class="pin-type pin-type--can">CAN</span></td><td class="pin-level">CAN</td><td>CAN2 high</td></tr>
<tr data-pin="3"><td>3</td><td class="pin-sig">CAN-L</td><td><span class="pin-type pin-type--can">CAN</span></td><td class="pin-level">CAN</td><td>CAN2 low</td></tr>
<tr data-pin="4"><td>4</td><td class="pin-sig">GND</td><td><span class="pin-type pin-type--gnd">Ground</span></td><td class="pin-level">0 V</td><td>Ground</td></tr>
</tbody>
</table>
</section>
</div>

</div>

!!! note "Onboard Power Monitoring"
    The board includes an onboard voltage-sensing module (**INA238**). To also measure current draw or monitor an external battery, connect a compatible I2C power module to **09 PWR I2C**.

!!! danger "Power Input"
    Observe correct polarity on **10 PWR IN**. Input voltage must stay within **4S to 8S LiPo**; reverse polarity or over-voltage may permanently damage the board. Power the board exclusively through the **XT30 cable supplied by Lectron**: it compensates for voltage ripples caused by the motors, and a third-party or incorrectly wired cable may damage the onboard regulator stage.

!!! warning "Logic Levels"
    Most logic pins are **3.3V tolerant only**. Do **not** apply 5V logic levels to signal pins, and never source servo/motor power from the peripheral 5V rail.

!!! warning "Power Budget"
    The peripheral 5V rail is shared across all connectors on each side. The **total current** drawn from all **FMU ports** combined must not exceed **1.5 A**. The same **1.5 A** total limit applies to all **CM5 ports** combined. Budget the current across connected peripherals accordingly.
