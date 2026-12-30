/*! partenza v0.1.1 | MIT License | https://akshittiwari.cv */
// The catalogue: named, ready-made displays. Each one is a kind plus a set of options, so
// <pz-display preset="departures-hall"> or renderPreset('departures-hall') draws it in one line.
import { render } from './render.js';

const list = [];
const fam = [];

function family(id, name, kind, about, rows) {
  fam.push({ id, name, about, count: rows.length });
  for (const [pid, pname, options, note, k] of rows) list.push({ id: pid, name: pname, family: id, kind: k || kind, options, note });
}

family('split-flap', 'Split-flap boards', 'flap', 'Cards on a drum that clatter round to the next letter, as on station and airport boards.', [
  ['departures-hall', 'Departures Hall', { skin: 'airport', columns: '5,12,3', header: 'TIME,DESTINATION,GATE', value: '09:40,LISBON,A12;10:05,NAIROBI,B04;10:30,OSAKA,C21', size: 40 }, 'A three-row airport board with time, city and gate columns.'],
  ['partenze', 'Partenze', { skin: 'rail', columns: '5,15,2', header: 'ORA,DESTINAZIONE,BIN', value: '07:15,MILANO CENTRALE,4;07:42,VENEZIA S.LUCIA,11;08:05,ROMA TERMINI,7', size: 40 }, 'The Italian station board that gave the library its name.'],
  ['platform-two', 'Platform Two', { skin: 'carbon', columns: '5,15', header: 'DEPARTS,CALLING AT', value: '12:04,BRISTOL PARKWAY;12:19,READING', size: 44 }, 'A two-row platform indicator with wide destination cards.'],
  ['arrivals-gate', 'Arrivals Gate', { skin: 'midnight', columns: '6,10,7', header: 'FLIGHT,FROM,STATUS', value: 'PZ 204,MUMBAI,LANDED;PZ 118,TORONTO,DELAYED', size: 40 }, 'An arrivals board in deep blue with a status column.'],
  ['night-ferry', 'Night Ferry', { skin: 'slate', columns: '5,11,4', header: 'SAILS,PORT,DECK', value: '21:30,PIRAEUS,B;23:00,BARI,C', size: 42 }, 'A ferry terminal board in cool slate.'],
  ['bus-depot', 'Bus Depot', { skin: 'harvest', columns: '3,13,5', header: 'NO,ROUTE,DUE', value: '42,MARKET SQUARE,3 MIN;17,HARBOUR ROAD,9 MIN', size: 42 }, 'A warm yellow depot board with route numbers.'],
  ['one-word', 'One Word', { skin: 'carbon', value: 'HELLO', size: 88 }, 'A single large word that is ready for a page header.'],
  ['welcome-row', 'Welcome Row', { skin: 'paper', value: 'WELCOME', size: 72 }, 'White cards with black letters, as on older station boards.'],
  ['cream-timetable', 'Cream Timetable', { skin: 'cream', value: 'NEXT TRAIN 4 MIN', size: 48 }, 'Cream cards with soft brown ink for a gentle notice.'],
  ['signal-red', 'Signal Red', { skin: 'signal', value: 'NOW BOARDING', size: 56 }, 'Bright red cards that are hard to miss.'],
  ['tangerine-bar', 'Tangerine Bar', { skin: 'tangerine', value: 'OPEN LATE', size: 60, font: 'round' }, 'A friendly rounded face on tangerine cards.'],
  ['avocado-kitchen', 'Avocado Kitchen', { skin: 'avocado', value: 'SOUP OF THE DAY', size: 46, font: 'slab' }, 'A seventies kitchen green with a slab face.'],
  ['forest-lodge', 'Forest Lodge', { skin: 'forest', value: 'TRAIL OPEN', size: 56 }, 'Dark green cards for a lodge or a park gate.'],
  ['midnight-lounge', 'Midnight Lounge', { skin: 'midnight', value: 'LOUNGE', size: 80, font: 'tall' }, 'Tall letters on navy cards.'],
  ['mint-diner', 'Mint Diner', { skin: 'mint', value: 'PIE 2.50', size: 64, font: 'round' }, 'Mint cards with a rounded face, made for a menu price.'],
  ['blush-boutique', 'Blush Boutique', { skin: 'blush', value: 'NEW IN', size: 68, font: 'tall' }, 'Soft pink cards for a shop window.'],
  ['kraft-ticket', 'Kraft Ticket', { skin: 'kraft', value: 'ADMIT ONE', size: 56, font: 'slab' }, 'Brown paper cards that look like a printed ticket.'],
  ['bone-gallery', 'Bone Gallery', { skin: 'bone', value: 'ROOM 14', size: 64 }, 'Off-white cards for a quiet gallery label.'],
  ['cocoa-cafe', 'Cocoa Cafe', { skin: 'cocoa', value: 'FLAT WHITE', size: 54, font: 'round' }, 'Dark brown cards for a coffee menu.'],
  ['ice-rink', 'Ice Rink', { skin: 'ice', value: 'SESSION 3', size: 60 }, 'Pale blue cards with dark ink.'],
  ['violet-club', 'Violet Club', { skin: 'violet', value: 'DOORS 21:00', size: 54, font: 'tall' }, 'Violet cards for a club night.'],
  ['lido-pool', 'Lido Pool', { skin: 'lido', value: 'LANE 4', size: 64 }, 'Deep sea green cards for a pool or a sports hall.'],
  ['gate-number', 'Gate Number', { skin: 'airport', value: 'B27', size: 120, font: 'tall' }, 'Three very large cards for a gate or a room number.'],
  ['flight-code', 'Flight Code', { skin: 'carbon', value: 'PZ 2041', size: 72 }, 'A flight number in the classic black and white.'],
  ['price-board', 'Price Board', { skin: 'paper', value: '14.99', size: 96, font: 'tall', charset: ' 0123456789.' }, 'Digits only, so each card reaches its number quickly.'],
  ['score-line', 'Score Line', { skin: 'forest', columns: '8,2', value: 'HOME,3;AWAY,1', size: 56, aligns: 'left,right' }, 'A two-row scoreboard with team and score.'],
  ['queue-ticket', 'Queue Ticket', { skin: 'signal', value: 'A047', size: 104, font: 'tall' }, 'The ticket number above a service counter.'],
  ['word-clock-row', 'Clock Row', { skin: 'carbon', mode: 'clock', format: 'HH:mm:ss', size: 64, charset: ' 0123456789:' }, 'A split-flap row that tells the time to the second.'],
  ['date-row', 'Date Row', { skin: 'cream', mode: 'date', format: 'ddd DD MMM', size: 56 }, "Today's date on cream cards."],
  ['rotating-cities', 'Rotating Cities', { skin: 'airport', mode: 'cycle', values: 'LISBON|NAIROBI|OSAKA|TORONTO|MUMBAI', length: 8, size: 72 }, 'One row that turns through a list of cities.'],
  ['launch-countdown', 'Launch Countdown', { skin: 'carbon', mode: 'countdown', seconds: 600, format: 'mm:ss', size: 96, font: 'tall', charset: ' 0123456789:' }, 'A ten-minute countdown on tall cards.'],
  ['cased-departures', 'Cased Departures', { skin: 'carbon', columns: '5,12,3', value: '16:20,GLASGOW,2;16:45,YORK,9', size: 38, housing: 'station', caption: 'Departures' }, 'A board mounted in a dark station case with a caption.'],
  ['walnut-message', 'Walnut Message', { skin: 'cream', value: 'BACK AT TWO', size: 48, housing: 'walnut' }, 'A message board in a walnut cabinet.'],
  ['aluminium-status', 'Aluminium Status', { skin: 'carbon', value: 'ALL SYSTEMS GO', size: 44, housing: 'aluminium', caption: 'Status' }, 'A status line set in brushed aluminium.'],
]);

family('flip-clock', 'Flip clocks and calendars', 'flip', 'Two-part cards that fall once to show the next number, as on a bedside clock.', [
  ['bedside-1971', 'Bedside 1971', { skin: 'carbon', mode: 'clock', format: 'HH:mm' }, 'The black flip clock that sat on every bedside table.'],
  ['bedside-seconds', 'Bedside With Seconds', { skin: 'carbon', mode: 'clock', format: 'HH:mm:ss', size: 80 }, 'Hours, minutes and seconds on three cards.'],
  ['twelve-hour', 'Twelve Hour', { skin: 'paper', mode: 'clock', format: 'h:mm A', size: 88 }, 'A white twelve-hour clock with an AM and PM card.'],
  ['cream-mantel', 'Cream Mantel', { skin: 'cream', mode: 'clock', format: 'HH:mm', housing: 'walnut' }, 'Cream cards in a walnut case for a mantelpiece.'],
  ['orange-cube', 'Orange Cube', { skin: 'paper', mode: 'clock', format: 'HH:mm', housing: 'orange', size: 84 }, 'White cards in a glossy orange shell.'],
  ['space-age-white', 'Space Age White', { skin: 'carbon', mode: 'clock', format: 'HH:mm', housing: 'enamel', font: 'round' }, 'Rounded numerals in a white enamel shell.'],
  ['teak-desk', 'Teak Desk', { skin: 'bone', mode: 'clock', format: 'HH:mm', housing: 'teak', font: 'slab' }, 'A slab face in a teak desk case.'],
  ['brass-carriage', 'Brass Carriage', { skin: 'carbon', mode: 'clock', format: 'HH:mm', housing: 'brass', font: 'slab', size: 80 }, 'A small brass travel clock.'],
  ['chrome-lobby', 'Chrome Lobby', { skin: 'carbon', mode: 'clock', format: 'HH:mm', housing: 'chrome', size: 110 }, 'A large chrome clock for a lobby wall.'],
  ['mint-alarm', 'Mint Alarm', { skin: 'mint', mode: 'clock', format: 'HH:mm', font: 'round', housing: 'mint', size: 84 }, 'A mint alarm clock with soft numerals.'],
  ['harvest-kitchen', 'Harvest Kitchen', { skin: 'harvest', mode: 'clock', format: 'HH:mm', font: 'tall' }, 'A yellow kitchen clock from the seventies.'],
  ['avocado-den', 'Avocado Den', { skin: 'avocado', mode: 'clock', format: 'HH:mm', font: 'slab', housing: 'olive' }, 'Avocado cards in an olive case.'],
  ['midnight-studio', 'Midnight Studio', { skin: 'midnight', mode: 'clock', format: 'HH:mm:ss', size: 72, housing: 'slab' }, 'A navy studio clock that shows seconds.'],
  ['signal-timer', 'Signal Timer', { skin: 'signal', mode: 'stopwatch', format: 'mm:ss', font: 'tall' }, 'A red stopwatch that counts up from zero.'],
  ['perpetual-calendar', 'Perpetual Calendar', { skin: 'paper', mode: 'date', format: 'ddd DD MMM', labels: 'Day,Date,Month', size: 84 }, 'Day, date and month on three labelled cards.'],
  ['bank-calendar', 'Bank Calendar', { skin: 'carbon', mode: 'date', format: 'DD MM YYYY', labels: 'Day,Month,Year', housing: 'aluminium', size: 76 }, 'The numeric date as shown in a bank hall.'],
  ['desk-date', 'Desk Date', { skin: 'cream', mode: 'date', format: 'dddd', size: 64, font: 'slab' }, 'One wide card that names the day.'],
  ['month-card', 'Month Card', { skin: 'kraft', mode: 'date', format: 'MMMM YYYY', size: 60, font: 'slab' }, 'The month and the year on kraft paper.'],
  ['event-countdown', 'Event Countdown', { skin: 'carbon', mode: 'countdown', seconds: 93784, format: 'DD:HH:mm:ss', labels: 'Days,Hours,Minutes,Seconds', size: 84 }, 'Days, hours, minutes and seconds to an event.'],
  ['sale-ends', 'Sale Ends', { skin: 'signal', mode: 'countdown', seconds: 7200, format: 'HH:mm:ss', labels: 'Hours,Minutes,Seconds', size: 76, font: 'tall' }, 'A bright countdown for an offer that ends soon.'],
  ['kitchen-timer', 'Kitchen Timer', { skin: 'paper', mode: 'countdown', seconds: 300, format: 'mm:ss', font: 'round', housing: 'cream' }, 'A five-minute timer in a cream case.'],
  ['score-flip', 'Score Flip', { skin: 'forest', value: '21 17', labels: 'Home,Away', size: 110, font: 'tall' }, 'Two score cards that you flip by hand or by code.'],
  ['take-a-number', 'Take A Number', { skin: 'paper', value: '086', size: 120, font: 'tall', housing: 'bezel', caption: 'Now serving' }, 'The number card above a deli counter.'],
  ['visitor-counter', 'Visitor Counter', { skin: 'carbon', mode: 'counter', from: 0, to: 12480, duration: 3200, group: true, size: 88 }, 'A count that runs up to a total and stops.'],
  ['year-card', 'Year Card', { skin: 'bone', value: '1974', size: 130, font: 'slab' }, 'One year on a single wide card.'],
  ['world-time', 'World Time', { skin: 'slate', mode: 'clock', format: 'HH:mm', tz: 'Asia/Tokyo', housing: 'bezel', caption: 'Tokyo', size: 72 }, 'A clock that is set to another city.'],
]);

family('led', 'Seven-segment LED', 'segment', 'Seven glowing bars per digit, as on calculators, alarm clocks and lab meters.', [
  ['pocket-calculator', 'Pocket Calculator', { skin: 'red', value: '3.14159', size: 44, length: 8, align: 'right' }, 'Small red digits behind a dark red lens.'],
  ['alarm-red', 'Alarm Red', { skin: 'red', mode: 'clock', format: 'HH:mm', size: 96 }, 'The red alarm clock that glowed through the night.'],
  ['alarm-green', 'Alarm Green', { skin: 'green', mode: 'clock', format: 'HH:mm', size: 96 }, 'The same clock with a calmer green lens.'],
  ['amber-oven', 'Amber Oven', { skin: 'amber', mode: 'clock', format: 'HH:mm', size: 64, housing: 'slab' }, 'An amber oven clock in a black panel.'],
  ['blue-hifi', 'Blue Hi-Fi', { skin: 'blue', value: '104.50', size: 60, housing: 'aluminium', caption: 'FM MHz' }, 'A tuner frequency behind a silver faceplate.'],
  ['ice-thermostat', 'Ice Thermostat', { skin: 'ice', value: '21.5', size: 84 }, 'Pale blue digits for a room temperature.'],
  ['white-scale', 'White Scale', { skin: 'white', value: '72.4', size: 80, shape: 'round' }, 'Soft white digits with rounded ends.'],
  ['orange-bench', 'Orange Bench', { skin: 'orange', value: '12.06', size: 64, housing: 'lab', caption: 'Volts DC' }, 'A bench power supply reading.'],
  ['lime-counter', 'Lime Counter', { skin: 'lime', value: '000482', size: 56, housing: 'rack', caption: 'Count' }, 'A lime event counter in a rack unit.'],
  ['pink-neon', 'Pink Neon', { skin: 'pink', value: '1986', size: 100, shape: 'round', slant: 10 }, 'Rounded pink digits with a strong lean.'],
  ['violet-synth', 'Violet Synth', { skin: 'violet', value: 'P-042', segments: 14, size: 60, housing: 'slab', caption: 'Program' }, 'A synthesiser patch number.'],
  ['stopwatch-red', 'Stopwatch Red', { skin: 'red', mode: 'stopwatch', format: 'mm:ss', size: 90 }, 'A red stopwatch that counts up.'],
  ['bomb-timer', 'Film Timer', { skin: 'red', mode: 'countdown', seconds: 90, format: 'mm:ss', size: 80, housing: 'pcb' }, 'A countdown on a bare circuit board, as in the films.'],
  ['lift-floor', 'Lift Floor', { skin: 'amber', value: '14', size: 130, shape: 'block' }, 'The floor number above a lift door.'],
  ['petrol-price', 'Fuel Price', { skin: 'red', value: '1.879', size: 110, shape: 'block', slant: 0 }, 'Upright block digits for a roadside price sign.'],
  ['shot-clock', 'Shot Clock', { skin: 'red', mode: 'countdown', seconds: 24, format: 'ss', size: 150, shape: 'block', slant: 0 }, 'A twenty-four second clock for a court.'],
  ['scoreboard-home', 'Scoreboard', { skin: 'amber', value: '07:42', size: 120, shape: 'block', slant: 0, housing: 'bezel', caption: 'Period 2' }, 'A large game clock with a caption.'],
  ['taxi-meter', 'Taxi Meter', { skin: 'red', value: '18.40', size: 60, housing: 'slab', caption: 'Fare' }, 'A fare reading that ticks upward.'],
  ['microwave', 'Microwave', { skin: 'green', mode: 'countdown', seconds: 150, format: 'm:ss', size: 68, housing: 'slab' }, 'A green cooking timer.'],
  ['radio-clock', 'Radio Clock', { skin: 'red', mode: 'clock', format: 'h:mm', size: 84, housing: 'walnut' }, 'A clock radio with a wood case.'],
  ['multimeter-led', 'Bench Multimeter', { skin: 'red', value: '4.998', size: 72, housing: 'cream', caption: 'k Ohm' }, 'A bench meter in a cream case.'],
  ['frequency-counter', 'Frequency Counter', { skin: 'orange', value: '14.230.00', size: 52, housing: 'rack', caption: 'kHz' }, 'A nine-digit frequency reading.'],
  ['thin-red', 'Thin Red', { skin: 'red', value: '2046', size: 110, weight: 0.06 }, 'Very fine segments for an elegant number.'],
  ['heavy-amber', 'Heavy Amber', { skin: 'amber', value: '88', size: 130, weight: 0.16 }, 'Thick segments that read from across a hall.'],
  ['upright-green', 'Upright Green', { skin: 'green', value: '0420', size: 90, slant: 0 }, 'Green digits with no lean at all.'],
  ['dim-ghost', 'Ghost Segments', { skin: 'red', value: '1', size: 110, length: 4, ghost: 0.22 }, 'Unlit segments stay visible, as on a real part.'],
  ['no-ghost', 'Clean Dark', { skin: 'ice', value: '9041', size: 96, ghost: 0 }, 'Unlit segments vanish completely.'],
  ['counter-up', 'Running Total', { skin: 'green', mode: 'counter', from: 0, to: 98652, duration: 3000, size: 76 }, 'A green total that runs up and stops.'],
  ['temperature-c', 'Temperature', { skin: 'amber', value: '37.2°C', segments: 14, size: 72 }, 'A temperature with a degree sign and a unit.'],
  ['bare-digits', 'Bare Digits', { skin: 'red', value: '12:00', size: 110, bare: true }, 'Digits with no glass behind them, ready for your own panel.'],
]);

family('lcd', 'Liquid crystal', 'segment', 'Dark segments on a pale reflective panel, as on watches and pocket calculators.', [
  ['wrist-watch', 'Wrist Watch', { skin: 'lcd', mode: 'clock', format: 'HH:mm:ss', size: 64 }, 'The grey-green face of a digital watch.'],
  ['solar-calculator', 'Solar Calculator', { skin: 'lcd-grey', value: '1234567.8', size: 54, length: 10, align: 'right' }, 'Ten digits on a grey panel.'],
  ['green-handheld', 'Green Handheld', { skin: 'lcd-green', value: 'SCORE 0420', segments: 14, size: 44 }, 'The yellow-green panel of an early handheld game.'],
  ['amber-backlight', 'Amber Backlight', { skin: 'lcd-amber', value: '21.5°C', segments: 14, size: 64 }, 'A panel with a warm amber backlight.'],
  ['blue-backlight', 'Blue Backlight', { skin: 'lcd-blue', value: 'TRACK 07', segments: 14, size: 48 }, 'White segments on a blue backlight.'],
  ['night-mode', 'Night Light', { skin: 'lcd-night', mode: 'clock', format: 'HH:mm', size: 90 }, 'A watch face with its light pressed on.'],
  ['negative-lcd', 'Negative Panel', { skin: 'lcd-negative', value: '108.0', size: 80 }, 'Light digits on a black panel, as in car dashboards.'],
  ['thermostat-lcd', 'Wall Thermostat', { skin: 'lcd', value: '20.5', size: 100, housing: 'enamel' }, 'A wall thermostat in a white shell.'],
  ['kitchen-scale', 'Kitchen Scale', { skin: 'lcd-grey', value: '0485', size: 84, housing: 'enamel', caption: 'Grams' }, 'A weight in grams on a kitchen scale.'],
  ['pedometer', 'Pedometer', { skin: 'lcd', mode: 'counter', from: 0, to: 8421, duration: 2600, size: 72 }, 'A step count that runs up.'],
  ['stopwatch-lcd', 'Sports Stopwatch', { skin: 'lcd', mode: 'stopwatch', format: 'mm:ss', size: 96, housing: 'signal' }, 'A stopwatch in a bright red case.'],
  ['parking-meter', 'Parking Meter', { skin: 'lcd-grey', mode: 'countdown', seconds: 2700, format: 'HH:mm', size: 76, housing: 'putty', caption: 'Time left' }, 'The time left on a parking meter.'],
  ['multimeter-lcd', 'Handheld Multimeter', { skin: 'lcd', value: '12.48', size: 96, housing: 'signal', caption: 'V DC' }, 'A handheld meter reading.'],
  ['fuel-pump-lcd', 'Pump Total', { skin: 'lcd-grey', value: '42.18', size: 110, slant: 0 }, 'Upright digits for a pump total.'],
  ['bike-computer', 'Bike Computer', { skin: 'lcd', value: '27.4', size: 110, weight: 0.13 }, 'A speed reading with heavy segments.'],
  ['alpha-lcd', 'Alphanumeric Panel', { skin: 'lcd', value: 'HELLO WORLD', segments: 16, size: 48 }, 'Sixteen segments per cell, enough for any letter.'],
  ['pager', 'Pager', { skin: 'lcd-green', value: 'CALL HOME', segments: 14, size: 40, housing: 'slab' }, 'A short message on a belt pager.'],
  ['organiser', 'Pocket Organiser', { skin: 'lcd-grey', mode: 'date', format: 'ddd DD MMM', segments: 14, size: 44 }, "Today's date on a pocket organiser."],
  ['e-paper-tag', 'Paper Tag', { skin: 'paper', value: '4.99', size: 110, slant: 0 }, 'Black digits on white, like a shelf price tag.'],
  ['e-paper-clock', 'Paper Clock', { skin: 'paper', mode: 'clock', format: 'HH:mm', size: 120, slant: 0, weight: 0.08 }, 'A calm white clock with fine black digits.'],
  ['dash-odometer', 'Dashboard Trip', { skin: 'lcd-negative', value: '184.6', size: 60, housing: 'slab', caption: 'Trip km' }, 'A trip distance in a dashboard.'],
  ['blood-pressure', 'Health Monitor', { skin: 'lcd-grey', value: '118', size: 120, housing: 'enamel', caption: 'Reading' }, 'A single large reading in a white shell.'],
]);

family('vfd', 'Vacuum fluorescent and plasma', 'segment', 'Blue-green and orange glowing segments, as on video recorders, tills and old petrol pumps.', [
  ['video-recorder', 'Video Recorder', { skin: 'vfd', value: '12:00', size: 72, housing: 'slab' }, 'The clock on a video recorder that nobody set.'],
  ['vfd-clock', 'Blue-Green Clock', { skin: 'vfd', mode: 'clock', format: 'HH:mm:ss', size: 68 }, 'A blue-green clock with seconds.'],
  ['cash-till', 'Cash Till', { skin: 'vfd', value: '24.50', size: 76, length: 8, align: 'right', housing: 'cream' }, 'A till total in a cream case.'],
  ['cd-player', 'Disc Player', { skin: 'vfd', value: 'TRACK 04 02:17', segments: 14, size: 40, housing: 'slab' }, 'A track number and its time.'],
  ['tuner-vfd', 'Tuner', { skin: 'vfd', value: 'FM 98.70', segments: 14, size: 52, housing: 'aluminium' }, 'A radio frequency behind silver.'],
  ['vfd-message', 'Blue-Green Message', { skin: 'vfd', value: 'THANK YOU', segments: 16, size: 56 }, 'Sixteen-segment letters in blue-green.'],
  ['microwave-vfd', 'Oven Panel', { skin: 'vfd', mode: 'countdown', seconds: 480, format: 'mm:ss', size: 72, housing: 'slab' }, 'A cooking countdown on a black panel.'],
  ['car-stereo', 'Car Stereo', { skin: 'vfd', value: 'CD 03', segments: 14, size: 56, housing: 'slab' }, 'A car stereo display.'],
  ['pump-plasma', 'Plasma Pump', { skin: 'plasma', value: '38.42', size: 96, slant: 0 }, 'Orange plasma digits on a fuel pump.'],
  ['plasma-clock', 'Plasma Clock', { skin: 'plasma', mode: 'clock', format: 'HH:mm', size: 100 }, 'A warm orange gas-discharge clock.'],
  ['pinball-score', 'Pinball Score', { skin: 'plasma', value: '1,204,500', size: 60, housing: 'slab', caption: 'Player 1' }, 'A pinball score with commas.'],
  ['plasma-message', 'Plasma Message', { skin: 'plasma', value: 'GAME OVER', segments: 16, size: 60 }, 'Orange letters on sixteen segments.'],
  ['lab-plasma', 'Lab Plasma', { skin: 'plasma', value: '1.00274', size: 64, housing: 'lab', caption: 'Volts' }, 'A precise voltage in a lab instrument.'],
  ['filament-clock', 'Filament Clock', { skin: 'filament', mode: 'clock', format: 'HH:mm', size: 110 }, 'Thin glowing wires in place of bars.'],
  ['filament-count', 'Filament Count', { skin: 'filament', value: '0728', size: 120 }, 'Four digits drawn in hot wire.'],
  ['filament-cased', 'Filament Meter', { skin: 'filament', value: '49.6', size: 90, housing: 'bakelite', caption: 'Hz' }, 'A wire display in a bakelite case.'],
]);

family('starburst', 'Fourteen and sixteen segment', 'segment', 'Starburst cells with diagonal bars that can spell words as well as numbers.', [
  ['starburst-red', 'Starburst Red', { skin: 'red', value: 'PARTENZA', segments: 14, size: 64 }, 'The library name on fourteen red segments.'],
  ['starburst-green', 'Starburst Green', { skin: 'green', value: 'READY', segments: 14, size: 80 }, 'One green word.'],
  ['starburst-amber', 'Starburst Amber', { skin: 'amber', value: 'INSERT COIN', segments: 14, size: 52 }, 'An arcade prompt in amber.'],
  ['sixteen-red', 'Sixteen Red', { skin: 'red', value: 'HIGH SCORE', segments: 16, size: 56 }, 'Sixteen segments give letters split top and bottom bars.'],
  ['sixteen-ice', 'Sixteen Ice', { skin: 'ice', value: 'SYSTEM OK', segments: 16, size: 56 }, 'A cool status line.'],
  ['sixteen-white', 'Sixteen White', { skin: 'white', value: 'NOW PLAYING', segments: 16, size: 48 }, 'White letters for a media player.'],
  ['starburst-orange', 'Starburst Orange', { skin: 'orange', value: 'STAND BY', segments: 14, size: 64, housing: 'rack' }, 'A standby notice in a rack unit.'],
  ['starburst-lime', 'Starburst Lime', { skin: 'lime', value: 'LEVEL 12', segments: 14, size: 64 }, 'A game level in lime.'],
  ['starburst-pink', 'Starburst Pink', { skin: 'pink', value: 'OPEN', segments: 14, size: 110, shape: 'round' }, 'Rounded pink letters for a shop door.'],
  ['starburst-violet', 'Starburst Violet', { skin: 'violet', value: 'ON AIR', segments: 14, size: 90 }, 'A studio notice in violet.'],
  ['ticker-starburst', 'Starburst Ticker', { skin: 'amber', mode: 'ticker', text: 'THE 09:40 TO LISBON IS NOW BOARDING AT GATE A12', segments: 14, length: 14, size: 52 }, 'A long sentence that steps through fourteen cells.'],
  ['word-cycle', 'Word Cycle', { skin: 'green', mode: 'cycle', values: 'HELLO|HOLA|CIAO|NAMASTE|SALUT', segments: 14, length: 7, size: 72 }, 'One greeting after another.'],
  ['date-starburst', 'Starburst Date', { skin: 'red', mode: 'date', format: 'ddd DD MMM', segments: 14, size: 60 }, "Today's date in red starburst cells."],
  ['block-letters', 'Block Letters', { skin: 'amber', value: 'EXIT', segments: 16, size: 120, shape: 'block', slant: 0 }, 'Upright block segments for a sign.'],
  ['fine-letters', 'Fine Letters', { skin: 'ice', value: 'QUIET PLEASE', segments: 16, size: 56, weight: 0.05 }, 'Hairline segments for a quiet notice.'],
  ['cockpit-readout', 'Cockpit Readout', { skin: 'orange', value: 'HDG 274', segments: 14, size: 56, housing: 'slab' }, 'A heading on a flight deck panel.'],
  ['amp-readout', 'Amplifier Readout', { skin: 'ice', value: 'VOL -24DB', segments: 14, size: 48, housing: 'aluminium' }, 'A volume level on a silver amplifier.'],
  ['vane-board', 'Vane Board', { skin: 'vane', value: '1845', size: 110 }, 'Painted vanes that flip into place, with no light at all.'],
  ['vane-white', 'White Vane', { skin: 'vane-white', value: '72', size: 140 }, 'White vanes on black for a scoreboard in daylight.'],
  ['vane-red', 'Red Vane', { skin: 'vane-red', value: '1.459', size: 110 }, 'Red vanes for a fuel price.'],
]);

family('dot-matrix', 'Dot matrix signs', 'matrix', 'Grids of small lamps that spell text and scroll it, as on buses and stock tickers.', [
  ['bus-front', 'Bus Front', { skin: 'amber', value: '42 MARKET SQ', size: 64 }, 'The amber sign on the front of a bus.'],
  ['platform-sign', 'Platform Sign', { skin: 'amber', lines: 2, value: '1st 12:04 Bristol;2nd 12:19 Reading', size: 44 }, 'Two rows of next trains.'],
  ['stock-ticker', 'Stock Ticker', { skin: 'green', mode: 'ticker', text: 'PZ ▲ 204.10   KRTZ ▼ 88.42   LUNA ▲ 12.07   ', cols: 60, size: 48 }, 'Share prices that slide past from right to left.'],
  ['news-zipper', 'News Zipper', { skin: 'red', mode: 'ticker', text: 'Good evening. Trains are running to time on all lines.   ', cols: 72, size: 44 }, 'A red headline that travels round a building.'],
  ['shop-open', 'Shop Open', { skin: 'red', value: 'OPEN', size: 96, shape: 'square' }, 'A square-pixel sign for a shop window.'],
  ['bulb-marquee', 'Bulb Marquee', { skin: 'filament', value: 'TONIGHT', size: 96, shape: 'bulb' }, 'Warm bulbs, as over a theatre door.'],
  ['bulb-scoreboard', 'Bulb Scoreboard', { skin: 'white', value: '21 : 17', size: 110, shape: 'bulb' }, 'A stadium score in white bulbs.'],
  ['arcade-credit', 'Arcade Credit', { skin: 'pink', value: 'CREDIT 02', size: 56, shape: 'square' }, 'A pink credit count in square pixels.'],
  ['diamond-sign', 'Diamond Sign', { skin: 'orange', value: 'SLOW', size: 100, shape: 'diamond' }, 'Diamond dots, as on a road sign.'],
  ['road-works', 'Road Works', { skin: 'amber', lines: 2, value: 'ROAD WORKS;AHEAD', align: 'center', size: 56, shape: 'square' }, 'A two-line roadside warning.'],
  ['ice-queue', 'Queue Board', { skin: 'ice', value: 'COUNTER 4 →', size: 60 }, 'A pale blue queue sign with an arrow.'],
  ['white-lift', 'Lift Arrow', { skin: 'white', value: '▲ 12', size: 100 }, 'A floor number with a travelling arrow.'],
  ['lime-terminal', 'Lime Sign', { skin: 'lime', value: 'Gate closes 09:25', size: 52 }, 'Lower-case text in lime.'],
  ['violet-stage', 'Violet Stage', { skin: 'violet', value: 'DOORS 8PM', size: 72 }, 'A violet sign for a venue.'],
  ['blue-clinic', 'Blue Clinic', { skin: 'blue', value: 'ROOM 3', size: 80 }, 'A calm blue room sign.'],
  ['matrix-clock', 'Matrix Clock', { skin: 'red', mode: 'clock', format: 'HH:mm:ss', size: 72 }, 'A dot matrix clock with seconds.'],
  ['matrix-date', 'Matrix Date', { skin: 'amber', mode: 'date', format: 'ddd DD MMM YYYY', size: 52 }, "Today's full date in amber."],
  ['rain-reveal', 'Rain Reveal', { skin: 'green', value: 'WELCOME', size: 80, transition: 'rain' }, 'Dots fall into place from the top.'],
  ['wipe-reveal', 'Wipe Reveal', { skin: 'amber', value: 'NEXT STOP', size: 72, transition: 'wipe' }, 'Text arrives in a wipe from the left.'],
  ['message-cycle', 'Message Cycle', { skin: 'amber', mode: 'cycle', values: 'MIND THE GAP|STAND CLEAR|DOORS CLOSING', cols: 78, size: 56, transition: 'wipe' }, 'Three notices that take turns.'],
  ['lcd-dot-pager', 'Dot Pager', { skin: 'lcd', lines: 2, value: 'Meet at six;by the clock', size: 40 }, 'A two-line liquid crystal message.'],
  ['lcd-dot-game', 'Dot Handheld', { skin: 'lcd-green', value: 'LEVEL 3 ♥♥♥', size: 48 }, 'Square pixels on a green panel.'],
  ['lcd-dot-blue', 'Blue Character Panel', { skin: 'lcd-blue', lines: 2, value: 'Temp   21.5°C;Humid  48 %', size: 40 }, 'The two-line blue panel found in maker kits.'],
  ['vfd-dot', 'Blue-Green Dot Panel', { skin: 'vfd', value: 'Volume ■■■■■□□□', size: 44 }, 'A volume bar made from character blocks.'],
  ['plasma-dot', 'Plasma Dot Panel', { skin: 'plasma', lines: 2, value: 'PLAYER 1;1,204,500', align: 'center', size: 52 }, 'An orange pinball panel.'],
  ['cased-ticker', 'Cased Ticker', { skin: 'red', mode: 'ticker', text: 'Partenza draws every retro display as plain SVG.   ', cols: 66, size: 40, housing: 'bezel' }, 'A moving message sign in its black case.'],
]);

family('flip-dot', 'Flip-dot boards', 'flipdot', 'Small discs that turn over with a click, bright on one side and black on the other.', [
  ['bus-flipdot', 'Bus Destination', { skin: 'yellow', value: '17 HARBOUR', size: 64 }, 'The yellow disc sign on a city bus.'],
  ['white-flipdot', 'White Discs', { skin: 'white', value: 'TERMINAL B', size: 64 }, 'White discs for an airport shuttle.'],
  ['green-flipdot', 'Green Discs', { skin: 'green', value: 'EXPRESS', size: 80 }, 'Fluorescent green discs.'],
  ['orange-flipdot', 'Orange Discs', { skin: 'orange', value: 'DEPOT', size: 90 }, 'Orange discs on a works vehicle.'],
  ['red-flipdot', 'Red Discs', { skin: 'red', value: 'NOT IN SERVICE', size: 52 }, 'A red out-of-service notice.'],
  ['blue-flipdot', 'Blue Discs', { skin: 'blue', value: 'LINE 5', size: 90 }, 'Blue discs for a tram line.'],
  ['pink-flipdot', 'Pink Discs', { skin: 'pink', value: 'HELLO', size: 100 }, 'Pink discs for an art wall.'],
  ['ink-flipdot', 'Ink On White', { skin: 'ink', value: 'GALLERY', size: 80 }, 'Black discs on a white board.'],
  ['flipdot-clock', 'Flip-Dot Clock', { skin: 'yellow', mode: 'clock', format: 'HH:mm', size: 110 }, 'A clock whose minutes click over.'],
  ['flipdot-date', 'Flip-Dot Date', { skin: 'white', mode: 'date', format: 'ddd DD MMM', size: 64 }, "Today's date in white discs."],
  ['flipdot-two-line', 'Two-Line Board', { skin: 'yellow', lines: 2, value: '42 MARKET SQ;via Harbour Rd', size: 48 }, 'Route and via text on two lines.'],
  ['flipdot-ticker', 'Flip-Dot Ticker', { skin: 'yellow', mode: 'ticker', text: 'This sign is made of hundreds of small discs.   ', cols: 60, size: 56 }, 'A sentence that walks across the board.'],
  ['flipdot-cycle', 'Flip-Dot Cycle', { skin: 'green', mode: 'cycle', values: 'CENTRAL|AIRPORT|STADIUM', cols: 48, size: 72 }, 'Three destinations in turn.'],
  ['flipdot-count', 'Flip-Dot Count', { skin: 'white', mode: 'counter', from: 0, to: 2048, duration: 4000, size: 110 }, 'A number that climbs disc by disc.'],
  ['flipdot-arrow', 'Flip-Dot Arrow', { skin: 'yellow', value: '← EXIT', size: 96 }, 'An exit sign with an arrow.'],
  ['flipdot-cased', 'Cased Board', { skin: 'yellow', value: 'PLATFORM 2', size: 60, housing: 'station' }, 'A board in a station case.'],
]);

family('nixie', 'Number tubes', 'nixie', 'Glass tubes in which a glowing wire numeral lights for each digit.', [
  ['neon-clock', 'Tube Clock', { skin: 'neon', mode: 'clock', format: 'HH:mm:ss' }, 'Six orange tubes that tell the time.'],
  ['neon-hours', 'Tube Hours', { skin: 'neon', mode: 'clock', format: 'HH:mm', size: 130 }, 'Four large tubes for hours and minutes.'],
  ['walnut-tubes', 'Walnut Tubes', { skin: 'neon', mode: 'clock', format: 'HH:mm', housing: 'walnut' }, 'Tubes on a walnut plinth.'],
  ['brass-tubes', 'Brass Tubes', { skin: 'neon', mode: 'clock', format: 'HH:mm:ss', housing: 'brass', size: 84 }, 'Tubes on a polished brass base.'],
  ['lab-counter', 'Lab Counter', { skin: 'neon', value: '004217', housing: 'lab', caption: 'Counts', size: 80 }, 'A particle counter from a physics lab.'],
  ['haze-tubes', 'Haze Tubes', { skin: 'haze', value: '1962', size: 120 }, 'Tubes with the blue haze of mercury vapour.'],
  ['ruby-tubes', 'Ruby Tubes', { skin: 'ruby', value: '8086', size: 110 }, 'Deep red tubes.'],
  ['amber-tubes', 'Amber Tubes', { skin: 'amber', value: '2718', size: 110 }, 'A softer amber glow.'],
  ['argon-tubes', 'Argon Tubes', { skin: 'argon', value: '3141', size: 110 }, 'Violet tubes filled with argon.'],
  ['frost-tubes', 'Frost Tubes', { skin: 'frost', value: '0451', size: 110 }, 'Cold white-blue tubes.'],
  ['jade-tubes', 'Jade Tubes', { skin: 'jade', value: '1024', size: 110 }, 'Green tubes for something unusual.'],
  ['tube-voltmeter', 'Tube Voltmeter', { skin: 'neon', value: '12.48', housing: 'bakelite', caption: 'Volts', size: 84 }, 'A voltmeter reading with a decimal point.'],
  ['tube-thermometer', 'Tube Thermometer', { skin: 'neon', value: '21°C', size: 110 }, 'A temperature in tubes.'],
  ['tube-countdown', 'Tube Countdown', { skin: 'neon', mode: 'countdown', seconds: 3600, format: 'mm:ss', size: 110 }, 'One hour counting down.'],
  ['tube-stopwatch', 'Tube Stopwatch', { skin: 'amber', mode: 'stopwatch', format: 'mm:ss', size: 100 }, 'A stopwatch in amber tubes.'],
  ['tube-counter', 'Tube Total', { skin: 'neon', mode: 'counter', from: 0, to: 65535, duration: 3600, digits: 5, size: 96 }, 'A total that runs up to a number.'],
  ['bare-tubes', 'Bare Tubes', { skin: 'neon', value: '42', size: 160, base: false }, 'Two large tubes with no socket.'],
  ['mesh-off', 'Clear Glass', { skin: 'neon', value: '1977', size: 110, mesh: false }, 'Tubes without the fine anode mesh.'],
]);

family('counters', 'Counter wheels', 'roller', 'Numbered wheels that roll to the next figure, as on odometers and tally counters.', [
  ['odometer', 'Odometer', { skin: 'black', value: '084217', size: 64 }, 'Six black wheels from a car dashboard.'],
  ['trip-meter', 'Trip Meter', { skin: 'trip', value: '0428.6', size: 60 }, 'A trip counter whose last wheel is white.'],
  ['white-odometer', 'White Odometer', { skin: 'white', value: '012480', size: 64 }, 'White wheels with black figures.'],
  ['cream-meter', 'Cream Meter', { skin: 'cream', value: '31764', size: 64, housing: 'bakelite', caption: 'kWh' }, 'An electricity meter in bakelite.'],
  ['brass-tally', 'Brass Tally', { skin: 'brass', value: '0147', size: 80, font: 'slab' }, 'A brass hand tally counter.'],
  ['petrol-pump', 'Petrol Pump', { skin: 'pump', value: '24.68', size: 96, font: 'tall' }, 'The rolling total on an old petrol pump.'],
  ['fruit-machine', 'Fruit Machine', { skin: 'reel', value: '777', size: 130, font: 'slab', gap: 0.12 }, 'Three wide reels showing a win.'],
  ['slate-counter', 'Slate Counter', { skin: 'slate', value: '004096', size: 64 }, 'A grey counter with one accent wheel.'],
  ['mint-counter', 'Mint Counter', { skin: 'mint', value: '2048', size: 84, font: 'round' }, 'Mint wheels with rounded figures.'],
  ['night-counter', 'Night Counter', { skin: 'night', value: '65536', size: 72 }, 'Navy wheels with pale figures.'],
  ['tape-counter', 'Tape Counter', { skin: 'white', value: '347', size: 56, housing: 'slab' }, 'The three-digit counter on a tape deck.'],
  ['mileage-run', 'Mileage Run', { skin: 'black', mode: 'counter', from: 0, to: 128450, duration: 3600, digits: 6, size: 64 }, 'An odometer that rolls up to a figure.'],
  ['stars-run', 'Star Count', { skin: 'night', mode: 'counter', from: 0, to: 2820, duration: 2600, digits: 5, size: 80 }, 'A good way to show a growing total.'],
  ['price-run', 'Pump Running', { skin: 'pump', mode: 'counter', from: 0, to: 42.18, decimals: 2, duration: 5000, size: 90, font: 'tall' }, 'A pump total that runs while fuel flows.'],
  ['roller-clock', 'Wheel Clock', { skin: 'black', mode: 'clock', format: 'HH:mm:ss', size: 72 }, 'A clock made of rolling wheels.'],
  ['roller-date', 'Wheel Date', { skin: 'cream', mode: 'date', format: 'DD.MM.YYYY', size: 60, font: 'slab' }, 'The date on cream wheels.'],
  ['gas-meter', 'Gas Meter', { skin: 'black', value: '02947.318', size: 52, accent: 3, housing: 'putty', caption: 'Cubic metres' }, 'A gas meter with three white decimal wheels.'],
  ['water-meter', 'Water Meter', { skin: 'white', value: '00418.72', size: 52, accent: 2, housing: 'brass' }, 'A water meter in a brass body.'],
  ['parcel-counter', 'Parcel Counter', { skin: 'cream', value: '000392', size: 60, housing: 'olive', caption: 'Items' }, 'A mechanical counter on a sorting machine.'],
  ['lap-counter', 'Lap Counter', { skin: 'trip', value: '07', size: 150, font: 'tall' }, 'Two very large wheels for laps.'],
  ['year-wheel', 'Year Wheel', { skin: 'brass', value: '1969', size: 110, font: 'slab' }, 'A year on brass wheels.'],
  ['countdown-wheels', 'Wheel Countdown', { skin: 'black', mode: 'countdown', seconds: 900, format: 'mm:ss', size: 96 }, 'Fifteen minutes on rolling wheels.'],
]);

family('screens', 'Phosphor screens', 'crt', 'Glowing text on curved glass, as on early terminals and home computers.', [
  ['green-terminal', 'Green Terminal', { skin: 'green', value: 'READY.\n> RUN PARTENZA', cols: 24, rows: 3 }, 'A green phosphor prompt.'],
  ['amber-terminal', 'Amber Terminal', { skin: 'amber', value: 'LOGIN: guest\nWELCOME BACK.', cols: 24, rows: 3 }, 'An amber office terminal.'],
  ['white-terminal', 'White Terminal', { skin: 'white', value: 'C:\\> dir /w', cols: 22, rows: 2 }, 'A white phosphor command line.'],
  ['blue-terminal', 'Blue Terminal', { skin: 'blue', value: '64K RAM SYSTEM\n38911 BYTES FREE', cols: 24, rows: 3 }, 'The blue start screen of a home computer.'],
  ['plasma-terminal', 'Plasma Terminal', { skin: 'plasma', value: 'SYSTEM ONLINE', cols: 18, rows: 2 }, 'An orange gas plasma laptop screen.'],
  ['paper-teletype', 'Paper Teletype', { skin: 'paper', value: 'ARRIVED SAFELY STOP\nLETTER FOLLOWS STOP', cols: 24, rows: 3, cursor: false }, 'Dark print on paper, like a telegram.'],
  ['violet-terminal', 'Violet Terminal', { skin: 'violet', value: 'HELLO, WORLD', cols: 16, rows: 2 }, 'A violet screen for something playful.'],
  ['boot-sequence', 'Boot Sequence', { skin: 'green', value: 'MEMORY TEST 640K OK\nLOADING DISPLAYS...\n11 KINDS FOUND\nREADY.', cols: 26, rows: 5 }, 'Four lines that type themselves on.'],
  ['radar-status', 'Radar Status', { skin: 'green', value: 'BEARING 274\nRANGE   12.4 NM\nCONTACT ●', cols: 20, rows: 4, cursor: false }, 'A small status block from a radar desk.'],
  ['mission-clock', 'Mission Clock', { skin: 'amber', mode: 'clock', format: 'HH:mm:ss', size: 54, cursor: false }, 'A clock typed in amber phosphor.'],
  ['terminal-date', 'Terminal Date', { skin: 'green', mode: 'date', format: 'ddd DD MMM YYYY', cursor: false }, "Today's date in green."],
  ['arcade-insert', 'Arcade Prompt', { skin: 'white', mode: 'cycle', values: 'INSERT COIN|PRESS START', cols: 13, size: 48, cursor: false, interval: 1400 }, 'Two prompts that alternate.'],
  ['big-prompt', 'Big Prompt', { skin: 'green', value: '>_', size: 96, cursor: false }, 'One large prompt for a heading.'],
  ['no-scanlines', 'Clean Glass', { skin: 'amber', value: 'NO SCAN LINES', scan: false }, 'The same phosphor without scan lines.'],
  ['cased-terminal', 'Cased Terminal', { skin: 'green', value: 'READY.', cols: 16, rows: 3, housing: 'cream' }, 'A terminal in a cream plastic case.'],
  ['putty-terminal', 'Putty Terminal', { skin: 'amber', value: 'A> _', cols: 16, rows: 3, cursor: false, housing: 'putty' }, 'An office machine in putty grey.'],
]);

family('meters', 'Meters', 'needle', 'Needles and bar ladders that show a level, as on hi-fi decks and lab benches.', [
  ['vu-cream', 'VU Cream', { skin: 'cream', value: 62, zone: 78 }, 'The cream level meter on a tape deck.'],
  ['vu-black', 'VU Black', { skin: 'black', value: 55, zone: 78 }, 'A black studio meter with a red zone.'],
  ['vu-amber', 'VU Backlit', { skin: 'amber', value: 48, zone: 80 }, 'A meter lit warmly from behind.'],
  ['vu-live', 'VU Live', { skin: 'cream', mode: 'demo', zone: 78, housing: 'aluminium' }, 'A needle that dances to an imaginary song.'],
  ['ivory-ammeter', 'Ivory Ammeter', { skin: 'ivory', value: 30, label: 'AMPS', housing: 'bakelite' }, 'An ammeter in a bakelite case.'],
  ['mint-meter', 'Mint Meter', { skin: 'mint', value: 70, label: 'SIGNAL' }, 'A mint signal strength meter.'],
  ['night-tuner', 'Night Tuner', { skin: 'night', value: 44, label: 'TUNING' }, 'A tuning meter on a dark receiver.'],
  ['white-lab', 'White Lab', { skin: 'white', value: 25, label: 'mA', housing: 'lab' }, 'A milliamp meter in a lab unit.'],
  ['blue-meter', 'Blue Meter', { skin: 'blue', value: 60, label: 'POWER' }, 'The blue power meter of a big amplifier.'],
  ['paper-gauge', 'Paper Gauge', { skin: 'paper', value: 35, label: 'LEVEL' }, 'A printed paper scale.'],
  ['speedometer', 'Speedometer', { skin: 'black', dial: 'round', value: 88, max: 220, ticks: 11, size: 200 }, 'A round dial with a red needle.'],
  ['rev-counter', 'Rev Counter', { skin: 'black', dial: 'round', value: 4.2, max: 8, ticks: 8, zone: 6.5, size: 200 }, 'A round dial with a red line.'],
  ['altimeter', 'Flight Gauge', { skin: 'flight', dial: 'round', value: 62, ticks: 10, size: 190 }, 'A cockpit gauge with white marks.'],
  ['pressure-gauge', 'Pressure Gauge', { skin: 'white', dial: 'round', value: 4.5, max: 10, ticks: 10, zone: 8, size: 180, housing: 'brass' }, 'A steam gauge in a brass ring.'],
  ['fuel-gauge', 'Fuel Gauge', { skin: 'black', value: 70, label: 'FUEL', numbers: false, ticks: 4, size: 110 }, 'A small gauge without numbers.'],
  ['ladder-vu', 'Stereo Ladder', { value: '64,52', bars: 2, peak: true, size: 150 }, 'Two LED ladders for left and right.', 'bars'],
  ['ladder-live', 'Stereo Live', { mode: 'demo', bars: 2, peak: true, size: 150, housing: 'slab' }, 'A stereo meter that moves by itself.', 'bars'],
  ['spectrum', 'Spectrum', { skin: 'studio', value: '40,62,78,70,55,64,48,36,28,20', bars: 10, segments: 14, size: 130 }, 'Ten bands of a graphic equaliser.', 'bars'],
  ['spectrum-live', 'Spectrum Live', { skin: 'studio', mode: 'demo', bars: 16, segments: 14, size: 130, peak: true }, 'Sixteen bands that move like music.', 'bars'],
  ['ember-level', 'Ember Level', { skin: 'ember', value: 72, direction: 'right', segments: 20, size: 220 }, 'One warm bar that fills from the left.', 'bars'],
  ['ice-level', 'Ice Level', { skin: 'ice', value: 45, direction: 'right', segments: 24, size: 240, shape: 'slim' }, 'A cool bar with slim segments.', 'bars'],
  ['dot-ladder', 'Dot Ladder', { skin: 'vu', value: '50,66,80,62', bars: 4, shape: 'dot', segments: 10, size: 120 }, 'Round dots in four columns.', 'bars'],
  ['signal-bars', 'Signal Bars', { skin: 'mono', value: '20,40,60,80,100', bars: 5, segments: 5, size: 70 }, 'Five steps of signal strength.', 'bars'],
  ['battery-level', 'Battery Level', { skin: 'signal', value: 68, direction: 'right', segments: 10, size: 150 }, 'A battery meter in ten steps.', 'bars'],
]);

family('lamps', 'Lamps and annunciators', 'lamp', 'Pilot lights, warning tiles and lit signs that are either on, off or blinking.', [
  ['pilot-green', 'Pilot Green', { color: 'green', label: 'POWER' }, 'One green pilot lamp with a label.'],
  ['pilot-red', 'Pilot Red', { color: 'red', label: 'RECORD', value: 'blink' }, 'A red lamp that blinks.'],
  ['pilot-row', 'Pilot Row', { labels: 'POWER,READY,BUSY,FAULT', colors: 'green,green,amber,red', value: 'on,on,blink,off' }, 'Four lamps that show the state of a machine.'],
  ['traffic-three', 'Three Aspect', { colors: 'red,amber,green', value: 'off,off,on', size: 56 }, 'Red, amber and green.'],
  ['jewel-row', 'Jewel Row', { colors: 'red,orange,yellow,green,cyan,blue,violet,pink', count: 8, size: 30 }, 'Eight colours of pilot lamp.'],
  ['square-keys', 'Lit Keys', { shape: 'square', labels: 'RUN,HOLD,STEP,RESET', colors: 'green,amber,white,red', value: 'on,off,off,off', size: 52 }, 'Square illuminated push keys.'],
  ['led-row', 'LED Row', { shape: 'led', colors: 'green', count: 8, value: 'on,on,on,on,on,off,off,off' }, 'Eight small LEDs as a status strip.'],
  ['led-activity', 'Activity LEDs', { shape: 'led', labels: 'TX,RX,LINK,ERR', colors: 'amber,amber,green,red', value: 'blink,blink,on,off', size: 26 }, 'Link and activity lights on a modem.'],
  ['annunciator', 'Annunciator Panel', { shape: 'tile', labels: 'OIL/PRESS,GEN/FAIL,FUEL/LOW,DOOR/OPEN,ICE,PITOT/HEAT,BATT,CABIN/ALT', colors: 'red,red,amber,amber,blue,green,amber,red', value: 'off,off,on,off,off,on,off,off' }, 'Eight warning tiles from a flight deck.'],
  ['master-caution', 'Master Caution', { shape: 'tile', label: 'MASTER/CAUTION', color: 'amber', value: 'blink', size: 84 }, 'One large tile that demands attention.'],
  ['control-room', 'Control Room', { shape: 'tile', columns: 3, labels: 'PUMP 1,PUMP 2,PUMP 3,VALVE A,VALVE B,ALARM', colors: 'green,green,green,white,white,red', value: 'on,on,off,on,off,blink' }, 'A two-row plant status panel.'],
  ['on-air', 'On Air', { shape: 'sign', label: 'ON AIR', color: 'red' }, 'The lit sign above a studio door.'],
  ['exit-sign', 'Exit', { shape: 'sign', label: 'EXIT', color: 'green' }, 'A green exit lightbox.'],
  ['applause', 'Applause', { shape: 'sign', label: 'APPLAUSE', color: 'amber', value: 'blink', rate: 1 }, 'A studio sign that flashes.'],
  ['recording', 'Recording', { shape: 'sign', label: 'RECORDING', color: 'red', value: 'blink', size: 52 }, 'A red sign that blinks slowly.'],
  ['vacancy', 'Vacancy', { shape: 'sign', labels: 'NO,VACANCY', colors: 'pink,cyan', value: 'off,on', size: 60 }, 'A motel sign in two parts.'],
  ['open-sign', 'Open', { shape: 'sign', label: 'OPEN', color: 'orange', font: 'round', size: 80 }, 'A warm lightbox for a shop door.'],
  ['walk-sign', "Don't Walk", { shape: 'sign', labels: "DON'T,WALK", colors: 'orange,white', value: 'on,off', size: 56 }, 'A pedestrian signal in words.'],
]);

export const presets = list;
export const families = fam;

const byId = new Map(list.map((p) => [p.id, p]));

// Finds a preset by its id.
export const preset = (id) => byId.get(id);

// Draws a preset as an SVG string. Extra options replace the ones the preset sets.
export function renderPreset(id, extra = {}) {
  const p = byId.get(id);
  if (!p) throw new Error(`Partenza has no preset called "${id}".`);
  let o = { ...p.options, ...extra };
  if (o.mode && o.value === undefined) o = { ...o, value: stillValue(p.kind, o) };
  return render(p.kind, o);
}

// A sensible fixed value for a preset that is live in the browser, so a still picture shows something.
export function stillValue(kind, o) {
  switch (o.mode) {
    case 'clock': return fill(o.format || 'HH:mm', { HH: '10', H: '10', hh: '10', h: '10', mm: '08', ss: '42', A: 'AM', a: 'am' });
    case 'date': return fill(o.format || 'ddd DD MMM', { YYYY: '1974', YY: '74', MMMM: 'OCTOBER', MMM: 'OCT', MM: '10', M: '10', DD: '12', D: '12', dddd: 'SATURDAY', ddd: 'SAT' });
    case 'countdown': return fill(o.format || 'HH:mm:ss', { DD: '01', D: '1', HH: '02', H: '2', mm: '14', m: '14', ss: '36', s: '36' });
    case 'stopwatch': return fill(o.format || 'mm:ss', { HH: '00', mm: '03', ss: '27' });
    case 'counter': {
      const decimals = Number(o.decimals) || 0;
      let s = Number(o.to ?? 100).toFixed(decimals);
      if (o.group) s = s.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      return s.padStart(Number(o.digits) || 0, '0');
    }
    case 'cycle': return String(o.values || '').split('|')[0];
    case 'ticker': {
      const t = [...String(o.text || '')];
      const room = kind === 'segment' ? Number(o.length) || 12 : Math.floor((Number(o.cols) || 60) / 6);
      return t.slice(0, room).join('').trimEnd();
    }
    case 'demo': return kind === 'bars' ? Array.from({ length: Number(o.bars) || 1 }, (_, i) => 35 + ((i * 37) % 50)).join(',') : '58';
    default: return o.value;
  }
}

function fill(format, map) {
  return String(format).replace(/YYYY|YY|MMMM|MMM|MM|M|DD|D|dddd|ddd|HH|H|hh|h|mm|m|ss|s|A|a/g, (t) => map[t] ?? t);
}
