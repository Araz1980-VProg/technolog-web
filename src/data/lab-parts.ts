// Components kept in the Technolog lab (curated from the founder's parts list, ~520 part types).
// Shown on the Lab & R&D page; the section hides itself if this list is empty.
export interface LabPartGroup {
  group: { en: string; tr: string; fa: string };
  items: string[];
}

export const LAB_PARTS_TOTAL = 520;

export const LAB_PARTS: LabPartGroup[] = [
  {
    group: { en: 'Microcontrollers & programming', tr: 'Mikrodenetleyiciler ve programlama', fa: 'میکروکنترلرها و پروگرامر' },
    items: ['ATmega32A', 'ATmega8A', 'ATtiny13A', 'ATtiny24A', 'STM32F103ZET6 board', 'Multi AVR programmer'],
  },
  {
    group: { en: 'Sensors', tr: 'Sensörler', fa: 'حسگرها' },
    items: ['LM35 temperature', 'HR202L humidity', 'Soil moisture', 'BMP180 pressure', 'Strain gauge', 'LDR light', 'GUVA-S12SD UV', 'MQ-2 gas', 'PIR HC-SR501', 'SRF05 ultrasonic', 'ADXL345 accelerometer', 'Hall effect', 'TCRT5000 IR'],
  },
  {
    group: { en: 'Communication', tr: 'Haberleşme', fa: 'ارتباطات' },
    items: ['MAX485 (RS485)', 'HC-05 Bluetooth', 'BLE 5 UART module', 'NRF24L01 + PA/LNA', '2.4 GHz antennas', 'Logic level converters'],
  },
  {
    group: { en: 'Power & batteries', tr: 'Güç ve bataryalar', fa: 'تغذیه و باتری' },
    items: ['78xx regulators', 'LM2576HV', 'XL4016 8 A buck', '5 V 3 A buck', 'TP4056 charger', '1S BMS', '18650 Li-ion cells', 'VIPer22A', '5 V 2 A SMPS'],
  },
  {
    group: { en: 'Drivers & actuators', tr: 'Sürücüler ve aktüatörler', fa: 'درایورها و عملگرها' },
    items: ['IRF540 / IRFZ44N / IRF740 MOSFETs', 'L293D', '10 A PWM motor controller', '5 V / 12 V relays', '12 V diaphragm water pump', '6 V air pump', '775 DC spindle', 'Stepper motor', 'Coreless motors'],
  },
  {
    group: { en: 'Displays & interface', tr: 'Ekranlar ve arayüz', fa: 'نمایشگر و رابط کاربری' },
    items: ['2.8" TFT touch', '3.2" touch screen', '16×2 LCD', '128×64 GLCD', '0.91" OLED', '7-segment displays', 'MAX7219', 'TM1638', 'Switches & potentiometers'],
  },
  {
    group: { en: 'Lighting', tr: 'Aydınlatma', fa: 'روشنایی' },
    items: ['CREE 3–5 W LEDs', '5 W COB LEDs', 'Constant-current LED drivers', '12 V LED strip', 'SMD & THT LEDs'],
  },
  {
    group: { en: 'Discretes & passives', tr: 'Ayrık ve pasif bileşenler', fa: 'قطعات گسسته و پسیو' },
    items: ['BJT transistors', 'Zener / Schottky / TVS diodes', 'Op-amps (LM358, LM324, LM339)', 'NE555', '74HC595', 'Resistors', 'Capacitors', 'Inductors & ferrites', 'Fuses'],
  },
  {
    group: { en: 'Prototyping & 3D printing', tr: 'Prototipleme ve 3D baskı', fa: 'نمونه‌سازی و چاپ سه‌بعدی' },
    items: ['ABS filament', '608ZZ / 625ZZ bearings', 'GT2 belt parts', 'Gears & shafts', 'PCB etching kit', 'Breadboards', 'XH / IDC / USB-C connectors', 'Screws, nuts, spacers'],
  },
  {
    group: { en: 'Bench tools & supplies', tr: 'Tezgâh aletleri ve sarf malzemeleri', fa: 'ابزار و ملزومات کارگاه' },
    items: ['60 W ceramic soldering iron', 'SMD tips', 'Flux & solder', 'Desoldering pump', 'HSS drills & end mills', 'ESD tweezers', 'Heat-shrink tubing', 'Isopropyl alcohol'],
  },
];
