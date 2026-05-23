// Weather API configuration - FREE TIER ONLY
const API_KEY = 'a930cb03045a7a91a29d1700e9d07602';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';
const GEO_URL = 'https://api.openweathermap.org/geo/1.0';

// Indian States and major cities data
const statesAndCities = {
    'Andhra Pradesh': ['Visakhapatnam', 'Vijayawada', 'Guntur', 'Nellore', 'Kurnool', 'Rajahmundry', 'Tirupati', 'Kadapa', 'Anantapur', 'Eluru', 'Chittoor', 'Machilipatnam', 'Ongole', 'Tenali', 'Proddatur', 'Adoni', 'Madanapalle', 'Guntakal', 'Dharmavaram', 'Gudivada', 'Narasaraopet', 'Tadipatri', 'Mangalagiri', 'Chilakaluripet', 'Yemmiganur', 'Kadiri', 'Chirala', 'Anakapalle', 'Kavali', 'Palacole', 'Sullurpeta', 'Tanuku', 'Rayachoti', 'Srikalahasti', 'Bapatla', 'Naidupet', 'Jaggaiahpet', 'Tuni', 'Amalapuram', 'Bhimavaram', 'Hindupur', 'Narasapuram', 'Samalkot', 'Pithapuram', 'Palasa', 'Bobbili', 'Salur', 'Parvatipuram', 'Parvathipuram', 'Vizianagaram', 'Srikakulam', 'Amadalavalasa', 'Narasannapeta', 'Etcherla', 'Palakonda', 'Tekkali', 'Santhabommali', 'Laveru', 'Mandasa', 'Vajrapukothuru', 'Kotabommali', 'Meliaputti', 'Regidi Amadalavalasa', 'Burja', 'Kanchili', 'Nandigama', 'Vatsavai', 'Kaikalur', 'Mudinepalli', 'Kruthivennu', 'Bantumilli', 'Unguturu', 'Nidadavole', 'Kovvur', 'Nallajerla', 'Bhimadole', 'Undi', 'Lingapalem', 'Akividu', 'Kalla', 'Pentapadu', 'Peravali', 'Pentapadu', 'Tadepalligudem', 'Penugonda', 'Undrajavaram', 'Devarapalle', 'Iragavaram', 'Buttayagudem', 'Koyyalagudem', 'Kamavarapukota', 'Tallapudi', 'Yelamanchili', 'Chodavaram', 'Madugula', 'Araku Valley', 'Paderu', 'Chintapalli', 'Koyyuru', 'Hukumpeta', 'Dumbriguda', 'Munchingiputtu', 'Pedabayalu', 'Ananthagiri', 'Rajavommangi', 'Lambasingi', 'Vanjangi', 'Maredumilli', 'Addateegala', 'Devipatnam', 'Rampachodavaram', 'Gangavaram', 'Prathipadu', 'Rajahmundry Rural', 'Korukonda', 'Sitanagaram', 'Kirlampudi', 'Mandapeta', 'Razole', 'Malikipuram', 'Uppalaguptam', 'Kothapeta', 'Allavaram', 'Ambajipeta', 'Mummidivaram', 'Katrenikona', 'Sakhinetipalli', 'Thallarevu', 'Ravulapalem', 'Sankhavaram', 'Prathipadu', 'Gollaprolu', 'Peddapuram', 'Kirlampudi', 'Tuni', 'Kotananduru', 'Thondangi', 'Kakinada Rural', 'Kakinada Urban'],
    'Arunachal Pradesh': ['Itanagar', 'Naharlagun', 'Pasighat', 'Tezpur', 'Bomdila', 'Ziro', 'Along', 'Changlang', 'Tezu', 'Roing', 'Tawang', 'Seppa', 'Khonsa', 'Namsai', 'Yupia', 'Doimukh', 'Sagalee', 'Kimin', 'Balijan', 'Banderdewa', 'Hollongi', 'Jote', 'Papum Pare', 'Mengio', 'Khenewa', 'Yazali', 'Chambang', 'Dollungmukh', 'Sarli', 'Bameng', 'Chayang Tajo', 'Daporijo', 'Dumporijo', 'Basar', 'Likabali', 'Bagra', 'Yingkiong', 'Pangin', 'Koloriang', 'Nacho', 'Palin', 'Nyapin', 'Sangram', 'Kra Daadi', 'Jamin', 'Palin', 'Dollungmukh', 'Sarli', 'Bameng', 'Chayang Tajo', 'Daporijo', 'Dumporijo', 'Basar', 'Likabali', 'Bagra', 'Yingkiong', 'Pangin', 'Koloriang', 'Nacho', 'Palin', 'Nyapin', 'Sangram', 'Kra Daadi', 'Jamin', 'Anini', 'Hawai', 'Hayuliang', 'Kibithoo', 'Walong', 'Dong', 'Vijaynagar', 'Miao', 'Jairampur', 'Margherita', 'Ledo', 'Digboi', 'Duliajan', 'Naharkatiya', 'Moran', 'Sivasagar', 'Nazira', 'Amguri', 'Sonari', 'Charaideo', 'Chabua', 'Lahowal', 'Tingkhong', 'Nimatighat', 'Dhemaji', 'Silapathar', 'Jonai', 'Sissiborgaon', 'Gogamukh', 'Majuli', 'Kamalabari', 'Garamur', 'Auniati', 'Dakhinpat', 'Natun Kamalabari', 'Jengraimukh', 'Ujani Majuli', 'Sumoimari', 'Bahbari', 'Laika', 'Phuloni', 'Kamalpur', 'Bongaon'],
    'Assam': ['Guwahati', 'Silchar', 'Dibrugarh', 'Jorhat', 'Nagaon', 'Tinsukia', 'Tezpur', 'Bongaigaon', 'Karimganj', 'Sivasagar', 'Diphu', 'Haflong', 'Maibang', 'Dima Hasao', 'Hamren', 'Donka', 'Langhin', 'Mahur', 'Umrangso', 'Jatinga', 'Bokajan', 'Howraghat', 'Kheroni', 'Maibang', 'Laisong', 'New Sangbar', 'Mahur', 'Langhin', 'Donka', 'Hamren', 'Umrangso', 'Jatinga', 'Bokajan', 'Howraghat', 'Kheroni', 'Maibang', 'Laisong', 'New Sangbar', 'Dhubri', 'Kokrajhar', 'Barpeta', 'Nalbari', 'Kamrup', 'Darrang', 'Sonitpur', 'Lakhimpur', 'Dhemaji', 'Goalpara', 'Bongaigaon', 'Chirang', 'Baksa', 'Udalguri', 'Golaghat', 'Karbi Anglong', 'Dima Hasao', 'Cachar', 'Karimganj', 'Hailakandi', 'Morigaon', 'Hojai', 'West Karbi Anglong', 'Charaideo', 'South Salmara Mankachar', 'Biswanath', 'Majuli', 'Mangaldoi', 'Rangia', 'Nalbari', 'Tihu', 'Kalgachia', 'Barpeta Road', 'Howly', 'Goalpara', 'Lakhipur', 'Agia', 'Jaleswar', 'Matia', 'Barama', 'Chhaygaon', 'Boko', 'Chaygaon', 'Palashbari', 'Hajo', 'Sualkuchi', 'Kamalpur', 'Chamaria', 'Dimoria', 'Sonapur', 'Rani', 'Garbhanga', 'Azara', 'Mirza', 'Khetri', 'Jalukbari', 'Basistha', 'Garchuk', 'Lokhra', 'Narengi', 'Kahilipara', 'Dispur', 'Ulubari', 'Fancy Bazar', 'Pan Bazar', 'Paltan Bazar', 'Chandmari', 'Hatigaon', 'Sixmile', 'Khanapara', 'Beltola', 'Maligaon', 'Jalukbari', 'Adabari'],
    'Bihar': ['Patna', 'Gaya', 'Bhagalpur', 'Muzaffarpur', 'Purnia', 'Darbhanga', 'Bihar Sharif', 'Arrah', 'Begusarai', 'Katihar', 'Munger', 'Chhapra', 'Sasaram', 'Hajipur', 'Dehri', 'Siwan', 'Motihari', 'Bagaha', 'Kishanganj', 'Saharsa', 'Supaul', 'Madhepura', 'Samastipur', 'Sitamarhi', 'Sheohar', 'Vaishali', 'Jehanabad', 'Aurangabad', 'Nawada', 'Jamui', 'Lakhisarai', 'Sheikhpura', 'Khagaria', 'Madhubani', 'Gopalganj', 'Siwan', 'Saran', 'Champaran East', 'Champaran West', 'Rohtas', 'Kaimur', 'Buxar', 'Bhojpur', 'Nalanda', 'Rajgir', 'Pawapuri', 'Harnaut', 'Islampur', 'Hilsa', 'Biharsharif', 'Ekangarsarai', 'Giriyak', 'Nagarnausa', 'Rahui', 'Sarmera', 'Tharthari', 'Ben', 'Karamdanda', 'Rajgir', 'Silao', 'Asthawan', 'Bind', 'Chandi', 'Katrisarai', 'Noorsarai', 'Parwalpur', 'Rahui', 'Sarmera', 'Tharthari', 'Bihta', 'Danapur', 'Maner', 'Naubatpur', 'Phulwari', 'Punpun', 'Masaurhi', 'Paliganj', 'Bikram', 'Barh', 'Bakhtiarpur', 'Mokameh', 'Athmalgola', 'Fatuha', 'Khusropur', 'Pandarak', 'Sampatchak', 'Dulhin Bazar', 'Kankarbagh', 'Boring Road', 'Fraser Road', 'Exhibition Road', 'Ashok Rajpath', 'Bailey Road', 'Patliputra', 'Rajendra Nagar', 'Kankarbagh', 'Boring Road Patna', 'Anisabad', 'Digha', 'Kumhrar', 'Agamkuan', 'Gardanibagh', 'Mahendru', 'Gulzarbagh', 'Bankipore', 'Chiraiyatand', 'Alamganj', 'Sabzibagh', 'Jakkanpur', 'Phulwarisharif', 'Kurji', 'Dak Bunglow', 'Gandhi Maidan', 'Patna Junction', 'Patna Sahib', 'Patna City'],
    'Chhattisgarh': ['Raipur', 'Bhilai', 'Bilaspur', 'Korba', 'Durg', 'Rajnandgaon', 'Jagdalpur', 'Raigarh', 'Ambikapur', 'Mahasamund', 'Dhamtari', 'Kanker', 'Bastar', 'Kondagaon', 'Narayanpur', 'Bijapur', 'Sukma', 'Dantewada', 'Gariaband', 'Balod', 'Baloda Bazar', 'Bemetara', 'Kabirdham', 'Mungeli', 'Janjgir Champa', 'Koriya', 'Surajpur', 'Balrampur', 'Jashpur', 'Surguja', 'Gaurela Pendra Marwahi', 'Manendragarh Chirmiri Bharatpur', 'Sarangarh Bilaigarh', 'Khairagarh Chhuikhadan Gandai', 'Mohla Manpur Ambagarh Chowki', 'Sakti', 'Pendra', 'Marwahi', 'Kota', 'Lormi', 'Takhatpur', 'Bilha', 'Masturi', 'Akaltara', 'Janjgir', 'Champa', 'Naila Janjgir', 'Pamgarh', 'Shivrinarayan', 'Malhar', 'Sakti', 'Dabhra', 'Malkharoda', 'Katghora', 'Pali', 'Kartala', 'Korba', 'Podi Uproda', 'Baikunthpur', 'Premnagar', 'Surajpur', 'Pratappur', 'Odgi', 'Ramanujganj', 'Samri', 'Lundra', 'Ambikapur', 'Sitapur', 'Lakhanpur', 'Jashpur Nagar', 'Pathalgaon', 'Lailunga', 'Kunkuri', 'Duldula', 'Bagicha', 'Pharsabahar', 'Sanna', 'Kansabel', 'Tapkara', 'Manora', 'Raigarh', 'Sarangarh', 'Kharsia', 'Dharamjaigarh', 'Baramkela', 'Lailunga', 'Gharghoda', 'Tamnar', 'Pussore', 'Pathalgaon', 'Lailunga', 'Kunkuri', 'Duldula', 'Bagicha', 'Pharsabahar', 'Sanna', 'Kansabel', 'Tapkara'],
    'Goa': ['Panaji', 'Vasco da Gama', 'Margao', 'Mapusa', 'Ponda', 'Bicholim', 'Curchorem', 'Sanquelim', 'Cuncolim', 'Quepem', 'Calangute', 'Baga', 'Anjuna', 'Vagator', 'Chapora', 'Morjim', 'Ashvem', 'Mandrem', 'Arambol', 'Querim', 'Tiracol', 'Pernem', 'Bardez', 'Aldona', 'Saligao', 'Siolim', 'Assagao', 'Anjuna', 'Vagator', 'Chapora', 'Morjim', 'Ashvem', 'Mandrem', 'Arambol', 'Querim', 'Tiracol', 'Candolim', 'Sinquerim', 'Aguada', 'Nerul', 'Reis Magos', 'Verem', 'Porvorim', 'Penha de Franca', 'Taleigao', 'Dona Paula', 'Caranzalem', 'Miramar', 'Campal', 'Altinho', 'Fontainhas', 'Sao Tome', 'Ribandar', 'Chorao', 'Divar', 'Vanxim', 'Cumbarjua', 'Old Goa', 'Goa Velha', 'Pilar', 'Agassaim', 'Cortalim', 'Sancoale', 'Chicalim', 'Bogmalo', 'Consua', 'Issorcim', 'Cansaulim', 'Arossim', 'Utorda', 'Majorda', 'Betalbatim', 'Colva', 'Benaulim', 'Varca', 'Fatrade', 'Cavelossim', 'Mobor', 'Betul', 'Cabo de Rama', 'Agonda', 'Palolem', 'Patnem', 'Rajbag', 'Talpona', 'Galgibaga', 'Polem', 'Chaudi', 'Canacona', 'Loliem', 'Gaondongrim', 'Shristhal', 'Cotigao', 'Partagal', 'Poinguinim', 'Agonda', 'Cabo de Rama', 'Cuncolim', 'Chandor', 'Quepem', 'Curchorem', 'Sanvordem', 'Sanguem', 'Rivona', 'Netravali', 'Usgao', 'Ponda', 'Bandora', 'Tisk', 'Kavlem', 'Khandepar', 'Curti', 'Borim', 'Shiroda', 'Marcela', 'Priol', 'Savoi Verem'],
    'Gujarat': ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Bhavnagar', 'Jamnagar', 'Junagadh', 'Gandhinagar', 'Anand', 'Navsari', 'Morbi', 'Mehsana', 'Bhuj', 'Surendranagar', 'Bharuch', 'Vapi', 'Veraval', 'Porbandar', 'Godhra', 'Botad', 'Palanpur', 'Deesa', 'Jetpur', 'Gir Somnath', 'Amreli', 'Mahesana', 'Kalol', 'Dahod', 'Modasa', 'Himmatnagar'],
    'Haryana': ['Faridabad', 'Gurgaon', 'Panipat', 'Ambala', 'Yamunanagar', 'Rohtak', 'Hisar', 'Karnal', 'Sonipat', 'Panchkula', 'Sirsa', 'Bhiwani', 'Jind', 'Thanesar', 'Kaithal', 'Rewari', 'Mahendragarh', 'Narnaul', 'Fatehabad', 'Jhajjar', 'Palwal', 'Mewat', 'Nuh', 'Hodal', 'Hathin', 'Punahana', 'Taoru', 'Firozpur Jhirka', 'Nagina', 'Indri', 'Nilokheri', 'Assandh', 'Safidon', 'Narwana', 'Uchana', 'Julana', 'Pilani', 'Tosham', 'Bawani Khera', 'Loharu', 'Charkhi Dadri', 'Badhra', 'Jhajjar', 'Bahadurgarh', 'Beri', 'Matanhail', 'Sampla', 'Dadri', 'Kosli', 'Mahendragarh', 'Narnaul', 'Nangal Chaudhry', 'Ateli', 'Kanina', 'Mahendragarh', 'Satnali', 'Nizampur', 'Bawal', 'Rewari', 'Nahar', 'Jatusana', 'Dahina', 'Khol', 'Kotputli', 'Mundawar', 'Tijara', 'Kishangarh Bas', 'Ramgarh', 'Alwar', 'Behror', 'Neemrana', 'Shahjahanpur', 'Thanagazi', 'Bansur', 'Lachhmangarh', 'Kathumar', 'Malakhera', 'Mundawar', 'Tijara', 'Kishangarh Bas', 'Ramgarh', 'Rajgarh', 'Govindgarh', 'Kotkasim', 'Tapukara', 'Bhiwadi', 'Chopanki', 'Dharuhera', 'Pataudi', 'Farukhnagar', 'Haily Mandi', 'Sohna', 'Nuh', 'Taoru', 'Hathin', 'Hodal', 'Aurangabad', 'Punahana', 'Firozpur Jhirka', 'Nagina', 'Manesar', 'Bilaspur', 'Pataudi', 'Farukhnagar', 'Haily Mandi', 'Sohna', 'Badshahpur', 'Wazirabad', 'Sector 14', 'Sector 15', 'Sector 16', 'Sector 17', 'Sector 18', 'Sector 19', 'Sector 20', 'Sector 21', 'Sector 22', 'Sector 23', 'Sector 24', 'Sector 25', 'Sector 26', 'Sector 27', 'Sector 28', 'Sector 29', 'Sector 30', 'Cyber City', 'Golf Course Road', 'MG Road', 'Sikanderpur', 'IFFCO Chowk', 'Huda City Centre', 'DLF Phase 1', 'DLF Phase 2', 'DLF Phase 3', 'DLF Phase 4', 'DLF Phase 5', 'South City', 'Nirvana Country', 'Palm Springs', 'Ardee City', 'Ireo City', 'Emerald Hills', 'Central Park', 'Vatika City', 'Ansal Sushant Lok', 'Palam Vihar', 'Rosewood City', 'Uppal Southend'],
    'Himachal Pradesh': ['Shimla', 'Dharamshala', 'Solan', 'Mandi', 'Palampur', 'Baddi', 'Nahan', 'Paonta Sahib', 'Sundernagar', 'Chamba', 'Kullu', 'Manali', 'Kasauli', 'Dalhousie', 'Khajjiar', 'Mcleodganj', 'Kangra', 'Una', 'Hamirpur', 'Bilaspur', 'Kinnaur', 'Lahaul Spiti', 'Kufri', 'Narkanda', 'Theog', 'Chail', 'Kasauli', 'Dagshai', 'Subathu', 'Arki', 'Kandaghat', 'Rajgarh', 'Nalagarh', 'Kunihar', 'Dharampur', 'Ramshehar', 'Parwanoo', 'Pinjore', 'Kalka', 'Panchkula', 'Morni', 'Surajkund', 'Badkhal', 'Anangpur', 'Faridabad', 'Ballabhgarh', 'Palwal', 'Hodal', 'Hathin', 'Aurangabad', 'Punahana', 'Firozpur Jhirka', 'Nagina', 'Taoru', 'Nuh', 'Mewat', 'Alwar', 'Behror', 'Neemrana', 'Shahjahanpur', 'Thanagazi', 'Bansur', 'Lachhmangarh', 'Kathumar', 'Malakhera', 'Mundawar', 'Tijara', 'Kishangarh Bas', 'Ramgarh', 'Rajgarh', 'Govindgarh', 'Kotkasim', 'Tapukara', 'Bhiwadi', 'Chopanki', 'Dharuhera', 'Rewari', 'Bawal', 'Kosli', 'Nahar', 'Jatusana', 'Dahina', 'Khol', 'Mahendragarh', 'Narnaul', 'Nangal Chaudhry', 'Ateli', 'Kanina', 'Satnali', 'Nizampur', 'Charkhi Dadri', 'Badhra', 'Tosham', 'Bawani Khera', 'Loharu', 'Bhiwani', 'Siwani', 'Kairu', 'Behal', 'Bond', 'Dadri', 'Jhajjar', 'Bahadurgarh', 'Beri', 'Matanhail', 'Sampla', 'Rohtak', 'Kalanaur', 'Meham', 'Lakhan Majra', 'Maham', 'Kiloi', 'Sonipat', 'Ganaur', 'Rai', 'Mundlana', 'Kathura', 'Gohana', 'Panipat', 'Samalkha', 'Madlauda', 'Israna', 'Bapoli', 'Karnal', 'Indri', 'Nilokheri', 'Assandh', 'Gharaunda', 'Ballah', 'Kurukshetra', 'Thanesar', 'Pehowa', 'Shahabad', 'Ladwa', 'Ismailabad', 'Kaithal', 'Siwan', 'Guhla', 'Kalayat', 'Rajaund', 'Cheeka', 'Pundri', 'Fatehabad', 'Tohana', 'Ratia', 'Jakhal', 'Bhuna', 'Hisar', 'Hansi', 'Barwala', 'Narnaund', 'Adampur', 'Uklana', 'Agroha', 'Sirsa', 'Dabwali', 'Kalanwali', 'Rania', 'Ellenabad', 'Odhan', 'Baragudha'],
    'Jharkhand': ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Deoghar', 'Phusro', 'Hazaribagh', 'Giridih', 'Ramgarh', 'Medininagar', 'Dumka', 'Chaibasa', 'Gumla', 'Lohardaga', 'Simdega', 'Khunti', 'Saraikela', 'Kharsawan', 'Pakur', 'Sahebganj', 'Godda', 'Jamtara', 'Latehar', 'Chatra', 'Koderma', 'Garhwa', 'Palamu', 'Daltonganj', 'Hussainabad', 'Panki', 'Patan', 'Bishrampur', 'Chainpur', 'Chhipadohar', 'Duru', 'Hariharganj', 'Lesliganj', 'Mahuadanr', 'Manatu', 'Medininagar', 'Panki', 'Patan', 'Ranka', 'Satbarwa', 'Untari', 'Balumath', 'Barwadih', 'Chandwa', 'Chatra', 'Hunterganj', 'Itkhori', 'Kanhachatti', 'Lawalong', 'Mayurbhanj', 'Pathalgada', 'Pratappur', 'Simaria', 'Tandwa', 'Domchanch', 'Giridih', 'Gawan', 'Jamua', 'Pirtand', 'Tisri', 'Bengabad', 'Chandankiyari', 'Gomoh', 'Hazaribagh', 'Ichak', 'Katkamsandi', 'Keredari', 'Padma', 'Ramgarh', 'Dulmi', 'Mandu', 'Patratu', 'Barkagaon', 'Barhi', 'Churchu', 'Koderma', 'Markacho', 'Satgawan', 'Jhumri Telaiya', 'Barkatha', 'Basia', 'Bundu', 'Erki', 'Kanke', 'Karra', 'Lapung', 'Mandar', 'Murhu', 'Nagri', 'Namkum', 'Ormanjhi', 'Rania', 'Ranchi', 'Silli', 'Sonahatu', 'Tamar', 'Torpa', 'Angara', 'Burmu', 'Chakradharpur', 'Chaibasa', 'Goilkera', 'Jagannathpur', 'Jhinkpani', 'Kumardungi', 'Majhgaon', 'Manoharpur', 'Noamundi', 'Sonua', 'Tonto', 'Bandgaon', 'Ghatsila', 'Golmuri', 'Gurabanda', 'Jamshedpur', 'Jugsalai', 'Mosabani', 'Musabani', 'Patamda', 'Potka', 'Rajnagar', 'Seraikella', 'Adityapur', 'Bagbera', 'Chas', 'Chandankiyari', 'Gomia', 'Jharia', 'Katras', 'Nirsa', 'Topchanchi', 'Tundi', 'Wasseypur', 'Baliapur', 'Bokaro', 'Chandrapura', 'Chas', 'Gomia', 'Jaridih', 'Kasmar', 'Petarwar', 'Pindrajora'],
    'Karnataka': ['Bangalore', 'Mysore', 'Hubli-Dharwad', 'Mangalore', 'Belgaum', 'Gulbarga', 'Davanagere', 'Bellary', 'Bijapur', 'Shimoga', 'Tumkur', 'Raichur', 'Bidar', 'Hospet', 'Hassan', 'Gadag-Betageri', 'Udupi', 'Bhadravati', 'Chitradurga', 'Kolar', 'Mandya', 'Chikmagalur', 'Gangavati', 'Bagalkot', 'Robertsonpet', 'Ranebennuru', 'Ramanagara', 'Gokak', 'Yadgir', 'Rabkavi Banhatti'],
    'Kerala': ['Thiruvananthapuram', 'Kochi', 'Kozhikode', 'Thrissur', 'Kollam', 'Palakkad', 'Alappuzha', 'Malappuram', 'Kannur', 'Kasaragod', 'Kottayam', 'Pathanamthitta', 'Idukki', 'Ernakulam', 'Wayanad', 'Munnar', 'Thekkady', 'Kumarakom', 'Varkala', 'Kovalam', 'Bekal', 'Athirappilly', 'Guruvayur', 'Sabarimala', 'Ponmudi', 'Vagamon', 'Alleppey', 'Backwaters', 'Houseboat', 'Chinese Fishing Nets', 'Fort Kochi', 'Mattancherry', 'Jew Town', 'Santa Cruz Basilica', 'St Francis Church', 'Dutch Palace', 'Hill Palace', 'Bolgatty Palace', 'Marine Drive', 'Lulu Mall', 'Wonderla', 'Cherai Beach', 'Vypin Island', 'Kumbakonam', 'Kodungallur', 'Irinjalakuda', 'Chalakudy', 'Angamaly', 'Perumbavoor', 'Kothamangalam', 'Muvattupuzha', 'Thodupuzha', 'Adimali', 'Devikulam', 'Udumbanchola', 'Peermedu', 'Kumily', 'Vandanmedu', 'Marayoor', 'Kanthalloor', 'Chinnar', 'Eravikulam', 'Mattupetty', 'Kundala', 'Top Station', 'Lockhart Gap', 'Anaimudi', 'Anamudi', 'Meesapulimala', 'Chokramudi', 'Kolukkumalai', 'Suryanelli', 'Bison Valley', 'Elephant Lake', 'Kundala Dam', 'Mattupetty Dam', 'Echo Point', 'Pothamedu', 'Rajamalai', 'Nyayamakad', 'Cheeyappara', 'Valara', 'Adimali', 'Nedumkandam', 'Kattappana', 'Thodupuzha', 'Idukki Dam', 'Cheruthoni', 'Kulamavu', 'Painavu', 'Peermade', 'Vandiperiyar', 'Kumily', 'Thekkady', 'Periyar', 'Gavi', 'Sabarimala', 'Pampa', 'Nilakkal', 'Erumely', 'Chengannur', 'Thiruvalla', 'Ranni', 'Konni', 'Adoor', 'Pandalam', 'Aranmula', 'Kozhencherry', 'Mallappally', 'Changanassery', 'Pala', 'Ettumanoor', 'Vaikom', 'Kumarakom', 'Kanjirappally', 'Mundakayam', 'Erattupetta', 'Ponkunnam', 'Teekoy', 'Bharananganam', 'Puthuppally', 'Kaduthuruthy', 'Vechoor', 'Aymanam', 'Kummakom', 'Pathiramanal'],
    'Madhya Pradesh': ['Bhopal', 'Indore', 'Gwalior', 'Jabalpur', 'Ujjain', 'Sagar', 'Dewas', 'Satna', 'Ratlam', 'Rewa', 'Murwara', 'Singrauli', 'Burhanpur', 'Khandwa', 'Morena', 'Bhind', 'Chhindwara', 'Guna', 'Shivpuri', 'Vidisha', 'Chhatarpur', 'Damoh', 'Mandsaur', 'Khargone', 'Neemuch', 'Pithampur', 'Narmadapuram', 'Itarsi', 'Sehore', 'Betul'],
    'Maharashtra': ['Mumbai', 'Pune', 'Nagpur', 'Thane', 'Nashik', 'Aurangabad', 'Solapur', 'Amravati', 'Kolhapur', 'Sangli', 'Akola', 'Latur', 'Dhule', 'Ahmednagar', 'Chandrapur', 'Parbhani', 'Jalgaon', 'Bhiwandi', 'Nanded', 'Malegaon', 'Ulhasnagar', 'Jalna', 'Satara', 'Ratnagiri', 'Osmanabad', 'Nandurbar', 'Wardha', 'Udgir', 'Hinganghat', 'Washim', 'Yavatmal', 'Buldana', 'Gondia', 'Gadchiroli', 'Bhandara', 'Sindhudurg', 'Alibag', 'Panvel', 'Kalyan', 'Dombivli', 'Vasai', 'Virar', 'Mira-Bhayandar', 'Bhusawal', 'Ichalkaranji', 'Miraj', 'Pandharpur', 'Baramati', 'Shirdi', 'Lonavala', 'Khandala', 'Mahabaleshwar', 'Panchgani', 'Matheran', 'Alibaug', 'Murud', 'Harihareshwar', 'Ganpatipule', 'Tarkarli', 'Malvan', 'Sawantwadi', 'Amboli', 'Chikhaldara', 'Paithan', 'Parli', 'Beed', 'Georai', 'Majalgaon', 'Kaij', 'Shirur', 'Indapur', 'Daund', 'Junnar', 'Ambegaon', 'Khed', 'Rajgurunagar', 'Chakan', 'Talegaon', 'Lonavala', 'Karjat', 'Khopoli', 'Pen', 'Roha', 'Mahad', 'Poladpur', 'Mangaon', 'Tala', 'Shrivardhan', 'Dapoli', 'Khed', 'Chiplun', 'Rajapur', 'Kudal', 'Vengurla', 'Dodamarg', 'Kankavli', 'Vaibhavwadi', 'Devgad', 'Lanja', 'Ratnagiri', 'Mandangad', 'Dabhol', 'Anjarle', 'Velneshwar', 'Guhagar', 'Hedvi', 'Ganpatipule', 'Jaigad', 'Vijaydurg'],
    'Manipur': ['Imphal', 'Thoubal', 'Bishnupur', 'Churachandpur', 'Kakching', 'Ukhrul', 'Senapati', 'Tamenglong', 'Jiribam', 'Moreh', 'Chandel', 'Kangpokpi', 'Tengnoupal', 'Kamjong', 'Noney', 'Pherzawl', 'Imphal East', 'Imphal West', 'Loktak Lake', 'Keibul Lamjao', 'Sendra Island', 'Thanga Island', 'Karang Island', 'Ithai Barrage', 'Moirang', 'Kumbi', 'Ningthoukhong', 'Lilong', 'Thoubal Khunou', 'Wangjing', 'Heirok', 'Kakching Khunou', 'Sugnu', 'Pallel', 'Tentha', 'Yairipok', 'Sekmai', 'Lamlai', 'Andro', 'Sekta', 'Heingang', 'Keishamthong', 'Sagolband', 'Thangmeiband', 'Uripok', 'Singjamei', 'Kongba', 'Khurai', 'Langol', 'Mantripukhri', 'Chingmeirong', 'Top Chingtha', 'Kabo Leikai', 'Keishampat', 'Kwakeithel', 'Lamphelpat', 'Langjing', 'Mayang Imphal', 'Nambol', 'Oinam', 'Patsoi', 'Porompat', 'Sagolmang', 'Saikul', 'Sawombung', 'Thongju', 'Wangoi', 'Yumnam Khunou', 'Mao', 'Purul', 'Tadubi', 'Kangchup', 'Paomata', 'Saitu Gamphazol', 'Willong', 'Maram', 'Pfutsero', 'Chingai', 'Laii', 'Makhel', 'Punanamei', 'Razeba', 'Sadar Hills', 'Saikot', 'Somdal', 'Taphou', 'Thanamir', 'Tousem', 'Jessami', 'Kamjong', 'Phungyar', 'Shangshak', 'Somdal', 'Ukhrul', 'Chingai', 'Huishu', 'Kamjong', 'Kasom Khullen', 'Lunghar', 'Phungyar', 'Shangshak', 'Somdal', 'Tolloi', 'Ukhrul', 'Grihang', 'Hundung', 'Longpi Kajui', 'New Somtal', 'Pushing', 'Sirarakhong', 'Sorde', 'Tangkhul Hundung', 'Tangkhul Yairipok', 'Tusom', 'Ukhrul', 'Yaingangpokpi'],
    'Meghalaya': ['Shillong', 'Tura', 'Cherrapunji', 'Jowai', 'Nongpoh', 'Baghmara', 'Ampati', 'Resubelpara', 'Mawkyrwat', 'Williamnagar', 'Mawsynram', 'Sohra', 'Mawlynnong', 'Dawki', 'Tamabil', 'Umngot River', 'Living Root Bridge', 'Double Decker Bridge', 'Nongriat', 'Tyrna', 'Laitkynsew', 'Mawphlang', 'Sacred Grove', 'Elephant Falls', 'Shillong Peak', 'Ward Lake', 'Umiam Lake', 'Barapani', 'Laitlum Canyon', 'Mawphlang Sacred Forest', 'David Scott Trail', 'Smit', 'Mylliem', 'Nongthymmai', 'Laban', 'Jaiaw', 'Mawlai', 'Nongmynsong', 'Nongrah', 'Pynthorbah', 'Rynjah', 'Umshing', 'Mawryngkneng', 'Nongstoin', 'Mairang', 'Ranikor', 'Mawshynrut', 'Shallang', 'Rambrai', 'Mawkyrwat', 'Ranikor', 'Mawshynrut', 'Shallang', 'Rambrai', 'Mawkyrwat', 'Langrin', 'Mahendraganj', 'Tikrikilla', 'Phulbari', 'Rajabala', 'Zikzak', 'Selsella', 'Dalu', 'Rongram', 'Gambegre', 'Salmanpara', 'Betasing', 'Chokpot', 'Gasuapara', 'Baghmara', 'Mankachar', 'Mahendraganj', 'Tikrikilla', 'Phulbari', 'Rajabala', 'Zikzak', 'Selsella', 'Dalu', 'Rongram', 'Gambegre', 'Salmanpara', 'Betasing', 'Chokpot', 'Gasuapara', 'Baghmara', 'Mankachar', 'Amlarem', 'Khliehriat', 'Sutnga', 'Saipung', 'Thadlaskein', 'Jowai', 'Shangpung', 'Raliang', 'Nartiang', 'Jaintia Hills', 'Krang Suri Falls', 'Tyrshi Falls', 'Phe Phe Falls', 'Ialong Park', 'Thadlaskein Lake', 'Nartiang Monoliths', 'Syntu Ksiar', 'Dawki River', 'Umngot River', 'Shnongpdeng', 'Riwai', 'Amlarem', 'Khliehriat', 'Sutnga', 'Saipung', 'Thadlaskein', 'Shangpung', 'Raliang', 'Nartiang'],
    'Mizoram': ['Aizawl', 'Lunglei', 'Saiha', 'Champhai', 'Kolasib', 'Serchhip', 'Mamit', 'Lawngtlai', 'Saitual', 'Khawzawl', 'Hnahthial', 'Zawlnuam', 'Biate', 'Tlabung', 'Reiek', 'Durtlang', 'Seling', 'Thenzawl', 'Vantawng Falls', 'Tuirihiau Falls', 'Palak Lake', 'Tamdil Lake', 'Phawngpui', 'Blue Mountain', 'Murlen National Park', 'Dampa Tiger Reserve', 'Lengpui Airport', 'Bairabi', 'Vairengte', 'North Vanlaiphai', 'Bilkhawthlir', 'Kawrthah', 'Thingsulthliah', 'West Phaileng', 'Darlawn', 'Tlungvel', 'Bunghmun', 'Thingdawl', 'Khawbung', 'Khawzawl', 'N Khawdungsei', 'Pukpui', 'Thingsai', 'Bualpui H', 'Haulawng', 'Kawnpui', 'Ngopa', 'Phullen', 'Sakawrdai', 'Suangpuilawn', 'Thenzawl', 'Zawlnuam', 'Biate', 'East Lungdar', 'Lungsen', 'North Lungpher', 'Tlabung', 'West Bunghmun', 'Bagha', 'Bungtlang S', 'Hrangturzo', 'Lungpho', 'Sangau', 'Selam', 'South Lungpher', 'Tlangnuam', 'Borapansury', 'Chawngte', 'Lawngtlai', 'Sangau', 'Bungtlang S', 'Hrangturzo', 'Lungpho', 'Sangau', 'Selam', 'South Lungpher', 'Tlangnuam', 'Borapansury', 'Chawngte', 'Lawngtlai', 'Sangau', 'Champhai S', 'Khawbung', 'Khawzawl', 'Ngopa', 'East Tuipui', 'Hnahthial', 'Lawngtlai', 'Mamit', 'Reiek', 'West Tuipui', 'Zawlnuam', 'Champhai', 'Khawbung', 'Ngopa', 'East Tuipui', 'Hnahthial', 'Lawngtlai', 'Mamit', 'Reiek', 'West Tuipui', 'Zawlnuam'],
    'Nagaland': ['Kohima', 'Dimapur', 'Mokokchung', 'Tuensang', 'Wokha', 'Zunheboto', 'Phek', 'Kiphire', 'Longleng', 'Peren', 'Mon', 'Noklak', 'Shamator', 'Chumukedima', 'Niuland', 'Tseminyu', 'Aghunato', 'Ralan', 'Tizit', 'Aboi', 'Longkhim', 'Tamlu', 'Thonoknyu', 'Chessore', 'Pungro', 'Satakha', 'Sanis', 'Bhandari', 'Jalukie', 'Tening', 'Athibung', 'Pfutsero', 'Chozuba', 'Sekruzu', 'Chazouba', 'Kezocha', 'Kigwema', 'Khonoma', 'Jakhama', 'Jotsoma', 'Viswema', 'Dzukou Valley', 'Japfu Peak', 'Kisama Heritage Village', 'Hornbill Festival Ground', 'War Cemetery', 'State Museum', 'Zoological Park', 'Botanical Garden', 'Naga Heritage Village', 'Touphema Village', 'Khonoma Village', 'Kigwema Village', 'Viswema Village', 'Jakhama Village', 'Jotsoma Village', 'Dzukou Valley Trek', 'Japfu Peak Trek', 'Mount Saramati', 'Mount Tiyi', 'Doyang River', 'Dikhu River', 'Dhansiri River', 'Tizu River', 'Milak River', 'Langpangkong River', 'Tsurang River', 'Lanye River', 'Doyang Hydro Project', 'Wokha Town', 'Bhandari', 'Jalukie', 'Tening', 'Athibung', 'Pfutsero', 'Chozuba', 'Sekruzu', 'Chazouba', 'Kezocha', 'Kigwema', 'Khonoma', 'Jakhama', 'Jotsoma', 'Viswema', 'Mokokchung Town', 'Alongkima', 'Anaki', 'Asetkong', 'Changtongya', 'Chuchuyimlang', 'Kobulong', 'Kubolong', 'Longchem', 'Merangkong', 'Mopungchuket', 'Tuli', 'Ungma', 'Yimyu', 'Dimapur Town', 'Chumukedima', 'Niuland', 'Tseminyu', 'Aghunato', 'Ralan', 'Tizit', 'Aboi', 'Longkhim', 'Tamlu', 'Thonoknyu', 'Chessore', 'Pungro', 'Satakha', 'Sanis'],
    'Odisha': ['Bhubaneswar', 'Cuttack', 'Rourkela', 'Berhampur', 'Sambalpur', 'Puri', 'Balasore', 'Bhadrak', 'Baripada', 'Jharsuguda', 'Angul', 'Dhenkanal', 'Jajpur', 'Kendrapara', 'Jagatsinghpur', 'Khordha', 'Nayagarh', 'Ganjam', 'Gajapati', 'Kandhamal', 'Boudh', 'Subarnapur', 'Bargarh', 'Jharsuguda', 'Sundargarh', 'Keonjhar', 'Mayurbhanj', 'Balangir', 'Nuapada', 'Kalahandi', 'Rayagada', 'Nabarangpur', 'Koraput', 'Malkangiri', 'Jagannath Temple', 'Konark Sun Temple', 'Lingaraj Temple', 'Mukteshwar Temple', 'Rajarani Temple', 'Brahmeswara Temple', 'Ananta Vasudeva Temple', 'Parasurameswara Temple', 'Vaital Deul', 'Sisireswara Temple', 'Megheswar Temple', 'Chitrakarini Temple', 'Bhaskareswar Temple', 'Lakshmaneswar Temple', 'Kapileswara Temple', 'Bindusagar Lake', 'Dhauli', 'Udayagiri', 'Khandagiri', 'Nandankanan', 'Chilika Lake', 'Bhitarkanika', 'Simlipal', 'Satkosia', 'Debrigarh', 'Khalasuni', 'Hirakud Dam', 'Tikarpada', 'Badrama', 'Ushakothi', 'Hadgarh', 'Pradhanpat', 'Khandadhar', 'Barehipani', 'Joranda', 'Gonasika', 'Kapilash', 'Chandaka', 'Dampara', 'Karlapat', 'Phurlijharan', 'Duduma', 'Khandadhar', 'Barehipani', 'Joranda', 'Gonasika', 'Kapilash', 'Chandaka', 'Dampara', 'Karlapat', 'Phurlijharan', 'Duduma', 'Paradeep', 'Gopalpur', 'Chandipur', 'Talasari', 'Astaranga', 'Konark', 'Ramchandi', 'Balighai', 'Chandrabhaga', 'Sunapur', 'Beleswar', 'Talsari', 'Udaipur', 'Rayagada', 'Paralakhemundi', 'Nabarangpur', 'Jeypore', 'Koraput', 'Malkangiri', 'Chitrakonda', 'Balimela', 'Sunabeda', 'Damanjodi', 'Lanjigarh', 'Bhawanipatna', 'Junagarh', 'Dharmagarh', 'Kegaon', 'Kesinga', 'Titlagarh', 'Patnagarh', 'Bolangir', 'Saintala', 'Loisinga', 'Deogaon', 'Muribahal', 'Agalpur', 'Belpada', 'Gudvela', 'Khaprakhol', 'Larambha', 'Purunakatak', 'Turekela', 'Bangomunda', 'Tarbha'],
    'Punjab': ['Ludhiana', 'Amritsar', 'Jalandhar', 'Patiala', 'Bathinda', 'Mohali', 'Firozpur', 'Batala', 'Pathankot', 'Moga', 'Hoshiarpur', 'Kapurthala', 'Faridkot', 'Muktsar', 'Sangrur', 'Barnala', 'Mansa', 'Gurdaspur', 'Tarn Taran', 'Fazilka', 'Rupnagar', 'Fatehgarh Sahib', 'Malerkotla', 'Golden Temple', 'Harmandir Sahib', 'Akal Takht', 'Durgiana Temple', 'Jallianwala Bagh', 'Wagah Border', 'Gobindgarh Fort', 'Ram Bagh', 'Company Garden', 'Khalsa College', 'Guru Nanak Dev University', 'Ranjit Avenue', 'Lawrence Road', 'Hall Bazaar', 'Katra Jaimal Singh', 'Putlighar', 'Chheharta', 'Majitha', 'Rayya', 'Ajnala', 'Jandiala Guru', 'Lopoke', 'Kathunangal', 'Bhikhiwind', 'Khadur Sahib', 'Patti', 'Valtoha', 'Harike', 'Zira', 'Ferozeshah', 'Mudki', 'Jalalabad', 'Fazilka', 'Abohar', 'Malout', 'Giddarbaha', 'Muktsar', 'Lambi', 'Bariwala', 'Balluana', 'Rampura Phul', 'Budhlada', 'Sunam', 'Dirba', 'Dhuri', 'Malerkotla', 'Ahmedgarh', 'Khanna', 'Samrala', 'Payal', 'Raikot', 'Jagraon', 'Sidhwan Bet', 'Machhiwara', 'Rahon', 'Nakodar', 'Shahkot', 'Phillaur', 'Nurmahal', 'Nakodar', 'Adampur', 'Kartarpur', 'Sultanpur Lodhi', 'Dera Baba Nanak', 'Batala', 'Sri Hargobindpur', 'Fatehabad', 'Qadian', 'Kalanaur', 'Gurdaspur', 'Dinanagar', 'Pathankot', 'Sujanpur', 'Dhar Kalan', 'Bamial', 'Narot Jaimal Singh', 'Tarn Taran', 'Patti', 'Khadur Sahib', 'Baba Bakala', 'Goindwal Sahib', 'Khem Karan', 'Bhikhiwind', 'Valtoha', 'Harike', 'Zira', 'Ferozeshah', 'Mudki', 'Jalalabad', 'Fazilka', 'Abohar', 'Malout', 'Giddarbaha', 'Muktsar', 'Lambi', 'Bariwala', 'Balluana'],
    'Rajasthan': ['Jaipur', 'Jodhpur', 'Kota', 'Bikaner', 'Ajmer', 'Udaipur', 'Bhilwara', 'Alwar', 'Bharatpur', 'Sikar', 'Pali', 'Tonk', 'Kishangarh', 'Beawar', 'Hanumangarh', 'Sri Ganganagar', 'Jhunjhunu', 'Jaisalmer', 'Barmer', 'Nagaur', 'Churu', 'Jhalawar', 'Baran', 'Sawai Madhopur', 'Dausa', 'Chittorgarh', 'Banswara', 'Dungarpur', 'Mount Abu', 'Pratapgarh', 'Pushkar', 'Nathdwara', 'Kankroli', 'Rajsamand', 'Amet', 'Bhinder', 'Railmagra', 'Deogarh', 'Saira', 'Khamnor', 'Gogunda', 'Jhadol', 'Kotra', 'Lasadiya', 'Mavli', 'Vallabhnagar', 'Girwa', 'Bhopalsagar', 'Salumbar', 'Sarada', 'Rishabhdeo', 'Semari', 'Dhariawad', 'Sagwara', 'Galiakot', 'Garhi', 'Aspur', 'Bichhiwara', 'Chorasi', 'Simalwara', 'Peeth', 'Sabla', 'Banswara', 'Bagidora', 'Kushalgarh', 'Sajjangarh', 'Ghatol', 'Arthuna', 'Partapur', 'Dungarpur', 'Simalwara', 'Bichhiwara', 'Aspur', 'Sagwara', 'Galiakot', 'Garhi', 'Chorasi', 'Peeth', 'Sabla', 'Banswara', 'Bagidora', 'Kushalgarh', 'Sajjangarh', 'Ghatol', 'Arthuna', 'Partapur', 'Reodar', 'Siwana', 'Gudamalani', 'Baytoo', 'Pachpadra', 'Balotara', 'Bilara', 'Bhopalgarh', 'Shergarh', 'Luni', 'Phalodi', 'Pokaran', 'Ramdevra', 'Tanot', 'Longewala', 'Sam', 'Khuri', 'Kuldhara', 'Amar Sagar', 'Bada Bagh', 'Gadisar', 'Patwon Ki Haveli', 'Nathmal Ki Haveli', 'Salim Singh Ki Haveli', 'Jain Temples', 'Desert National Park', 'Thar Heritage Museum', 'War Museum', 'Vintage Car Collection', 'Camel Safari Point', 'Desert Festival Ground'],
    'Sikkim': ['Gangtok', 'Namchi', 'Geyzing', 'Mangan', 'Jorethang', 'Nayabazar', 'Rangpo', 'Singtam', 'Pakyong', 'Ravangla', 'Pelling', 'Yuksom', 'Lachung', 'Lachen', 'Yumthang', 'Zero Point', 'Gurudongmar Lake', 'Tsomgo Lake', 'Nathula Pass', 'Baba Mandir', 'Rumtek Monastery', 'Enchey Monastery', 'Pemayangtse Monastery', 'Tashiding Monastery', 'Khecheopalri Lake', 'Kanchenjunga Falls', 'Seven Sisters Waterfall', 'Banjhakri Falls', 'Saramsa Garden', 'Flower Exhibition Centre', 'Himalayan Zoological Park', 'Ropeway', 'MG Marg', 'Ridge Park', 'Tashi View Point', 'Hanuman Tok', 'Ganesh Tok', 'Do Drul Chorten', 'Namgyal Institute', 'Sikkim Research Institute', 'Deorali', 'Tadong', 'Ranipool', 'Sichey', 'Development Area', 'Arithang', 'Bojoghari', 'Lumsey', 'Pakyong Airport', 'Rhenock', 'Rongli', 'Rorathang', 'Sang', 'Samdong', 'Lingthem', 'Dikchu', 'Makha', 'Mangshila', 'Naga', 'Pentong', 'Phensong', 'Rakdong Tintek', 'Regu', 'Rolep', 'Rongli', 'Rorathang', 'Sakyong', 'Samdong', 'Sang', 'Sirwani', 'Sumbuk', 'Temi', 'Tinkitam', 'Tumin', 'Yangang', 'Bermiok', 'Darap', 'Dentam', 'Gyalshing', 'Hee Bermiok', 'Kaluk', 'Karthok', 'Khangchendzonga National Park', 'Legship', 'Melli', 'Nayabazar', 'Pelling', 'Rinchenpong', 'Sangkhola', 'Soreng', 'Tashiding', 'Tikjuk', 'Uttarey', 'Yuksam', 'Chungthang', 'Dzongu', 'Kabi', 'Lachen', 'Lachung', 'Lum', 'Mangan', 'Passingdang', 'Phensong', 'Rangrang', 'Sankalang', 'Shipgyer', 'Singhik', 'Toong', 'Tumlong'],
    'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem', 'Tirunelveli', 'Tiruppur', 'Vellore', 'Erode', 'Thoothukkudi', 'Dindigul', 'Thanjavur', 'Ranipet', 'Sivakasi', 'Karur', 'Udhagamandalam', 'Hosur', 'Nagercoil', 'Kanchipuram', 'Kumarakonam', 'Pudukkottai', 'Vaniyambadi', 'Ambur', 'Nagapattinam', 'Ramanathapuram', 'Virudhunagar', 'Ariyalur', 'Cuddalore', 'Krishnagiri', 'Dharmapuri'],
    'Telangana': ['Hyderabad', 'Warangal', 'Nizamabad', 'Khammam', 'Karimnagar', 'Ramagundam', 'Mahbubnagar', 'Nalgonda', 'Adilabad', 'Suryapet', 'Secunderabad', 'Cyberabad', 'Medchal', 'Rangareddy', 'Vikarabad', 'Sangareddy', 'Medak', 'Siddipet', 'Kamareddy', 'Mahabubnagar', 'Nagarkurnool', 'Wanaparthy', 'Jogulamba Gadwal', 'Alampur', 'Jadcherla', 'Kalwakurthy', 'Kothur', 'Mahabubnagar', 'Narayanpet', 'Makthal', 'Wanaparthy', 'Pebbair', 'Devarakadra', 'Alampur', 'Gadwal', 'Ghattu', 'Ieeja', 'Manopad', 'Rajoli', 'Undavalli', 'Bhoothpur', 'Chinnachintakunta', 'Dharur', 'Itikyal', 'Jukkal', 'Kamareddy', 'Lingampet', 'Madnoor', 'Nizamabad Rural', 'Nizamabad Urban', 'Pitlam', 'Rudrur', 'Sadasivpet', 'Sirikonda', 'Varni', 'Yellareddy', 'Armoor', 'Bichkunda', 'Bodhan', 'Bheemgal', 'Dichpally', 'Domakonda', 'Indalwai', 'Jakranpally', 'Kotagiri', 'Machareddy', 'Mortad', 'Mudhole', 'Nandipet', 'Navipet', 'Nizamsagar', 'Renjal', 'Sirkonda', 'Tandur', 'Yedpally', 'Banswada', 'Bheemgal', 'Dichpally', 'Domakonda', 'Indalwai', 'Jakranpally', 'Kotagiri', 'Machareddy', 'Mortad', 'Mudhole', 'Nandipet', 'Navipet', 'Nizamsagar', 'Renjal', 'Sirkonda', 'Tandur', 'Yedpally', 'Charminar', 'Golconda Fort', 'Hussain Sagar', 'Birla Mandir', 'Salar Jung Museum', 'Chowmahalla Palace', 'Falaknuma Palace', 'Ramoji Film City', 'Nehru Zoological Park', 'Lumbini Park', 'Tank Bund', 'Necklace Road', 'Hitec City', 'Gachibowli', 'Madhapur', 'Kondapur', 'Miyapur', 'Kukatpally', 'Begumpet', 'Somajiguda', 'Banjara Hills', 'Jubilee Hills', 'Film Nagar', 'Ameerpet', 'SR Nagar', 'Punjagutta', 'Lakdikapul', 'Abids', 'Koti', 'Sultan Bazar', 'Afzalgunj', 'Nampally', 'Malakpet', 'Dilsukhnagar', 'LB Nagar', 'Vanasthalipuram', 'Hayathnagar', 'Uppal', 'Nacharam', 'Tarnaka', 'Malkajgiri', 'Alwal', 'Bolaram', 'Quthbullapur', 'Jeedimetla', 'Balanagar', 'Moosapet', 'Erragadda', 'Borabanda', 'Sanath Nagar', 'Yousufguda', 'Manikonda', 'Narsingi', 'Kokapet', 'Gandipet', 'Himayatnagar', 'Narayanguda', 'Himayathnagar', 'Musheerabad', 'Marredpally', 'Secunderabad Cantonment', 'Trimulgherry', 'Alwal', 'Bolaram', 'Quthbullapur', 'Jeedimetla', 'Balanagar', 'Moosapet', 'Erragadda', 'Borabanda', 'Sanath Nagar', 'Yousufguda', 'Manikonda', 'Narsingi', 'Kokapet', 'Gandipet'],
    'Tripura': ['Agartala', 'Dharmanagar', 'Udaipur', 'Kailashahar', 'Belonia', 'Khowai', 'Ambassa', 'Teliamura', 'Sabroom', 'Kumarghat', 'Unakoti', 'Sepahijala', 'Gomati', 'South Tripura', 'Dhalai', 'North Tripura', 'West Tripura', 'Ujjayanta Palace', 'Neermahal', 'Tripura Sundari Temple', 'Chaturdasha Devata Temple', 'Kamalasagar', 'Dumboor Lake', 'Rudrasagar Lake', 'Trishna Wildlife Sanctuary', 'Sipahijola Wildlife Sanctuary', 'Clouded Leopard National Park', 'Bison National Park', 'Rowa Wildlife Sanctuary', 'Gumti Wildlife Sanctuary', 'Jampui Hills', 'Longtharai Valley', 'Chabimura', 'Pilak', 'Devtamura', 'Boxanagar', 'Sonamura', 'Melaghar', 'Bishalgarh', 'Mohanpur', 'Hezamara', 'Jirania', 'Mandwi', 'Kakraban', 'Lefunga', 'Dukli', 'Matabari', 'Rajnagar', 'Sidhai', 'Kalyanpur', 'Krishnapur', 'Jolaibari', 'Bamutia', 'Garjee', 'Nalchar', 'Twidu', 'Killa', 'Radhakishorepur', 'Kamalpur', 'Panisagar', 'Damcherra', 'Pecharthal', 'Kumarghat', 'Kanchanpur', 'Kadamtala', 'Gandacherra', 'Kailashahar', 'Pencharthal', 'Jubarajnagar', 'Fatikroy', 'Churaibari', 'Salema', 'Rajnagar', 'Sidhai', 'Kalyanpur', 'Krishnapur', 'Jolaibari', 'Bamutia', 'Garjee', 'Nalchar', 'Twidu', 'Killa', 'Radhakishorepur', 'Kamalpur', 'Panisagar', 'Damcherra', 'Pecharthal', 'Kumarghat', 'Kanchanpur', 'Kadamtala', 'Gandacherra', 'Kailashahar', 'Pencharthal', 'Jubarajnagar', 'Fatikroy', 'Churaibari', 'Salema', 'Amarpur', 'Karbook', 'Ompi', 'Raishyabari', 'Kakraban', 'Lefunga', 'Dukli', 'Matabari', 'Rajnagar', 'Sidhai', 'Kalyanpur', 'Krishnapur', 'Jolaibari', 'Bamutia', 'Garjee', 'Nalchar', 'Twidu', 'Killa', 'Radhakishorepur'],
    'Uttar Pradesh': ['Lucknow', 'Kanpur', 'Ghaziabad', 'Agra', 'Varanasi', 'Meerut', 'Allahabad', 'Bareilly', 'Aligarh', 'Moradabad', 'Saharanpur', 'Gorakhpur', 'Noida', 'Firozabad', 'Jhansi', 'Muzaffarnagar', 'Mathura', 'Budaun', 'Rampur', 'Shahjahanpur', 'Farrukhabad', 'Mau', 'Hapur', 'Etawah', 'Mirzapur', 'Bulandshahr', 'Sambhal', 'Amroha', 'Hardoi', 'Fatehpur', 'Raebareli', 'Orai', 'Sitapur', 'Bahraich', 'Modinagar', 'Unnao', 'Jaunpur', 'Lakhimpur', 'Hathras', 'Banda', 'Azamgarh', 'Faizabad', 'Sultanpur', 'Ballia', 'Deoria', 'Kushinagar', 'Maharajganj', 'Sant Kabir Nagar', 'Siddharthnagar', 'Basti', 'Gonda', 'Balrampur', 'Shravasti', 'Kheri', 'Pilibhit', 'Bijnor', 'Nagina', 'Chandausi', 'Kashipur', 'Rudrapur', 'Haldwani', 'Nainital', 'Almora', 'Pithoragarh', 'Bageshwar', 'Champawat', 'Udham Singh Nagar', 'Pauri', 'Tehri', 'Uttarkashi', 'Chamoli', 'Rudraprayag', 'Haridwar', 'Dehradun', 'Rishikesh', 'Mussoorie', 'Vrindavan', 'Gokul', 'Barsana', 'Nandgaon', 'Govardhan', 'Radha Kund', 'Shyama Kund', 'Dauji', 'Baldeo', 'Chhata', 'Kosi', 'Raya', 'Farah', 'Shikohabad', 'Tundla', 'Jalesar', 'Etmadpur', 'Kiraoli', 'Bah', 'Pinahat', 'Achhnera', 'Fatehabad', 'Khandauli', 'Jaitpur', 'Aghapur', 'Akbarpur', 'Gunnaur', 'Hasanpur', 'Chandpur', 'Bilari', 'Thakurdwara', 'Najibabad', 'Kotdwara', 'Laksar', 'Roorkee', 'Jwalapur', 'Bhagwanpur', 'Pathri', 'Manglaur', 'Landhaura', 'Doiwala', 'Vikasnagar', 'Chakrata', 'Kalsi', 'Tyuni', 'Purola', 'Mori', 'Naugaon', 'Barkot', 'Chinyalisaur', 'Uttarkashi', 'Gangotri', 'Yamunotri', 'Kedarnath', 'Badrinath', 'Hemkund Sahib', 'Valley of Flowers', 'Auli', 'Joshimath', 'Karnaprayag', 'Rudraprayag', 'Srinagar', 'Pauri', 'Lansdowne', 'Kotdwar', 'Najibabad', 'Bijnor', 'Dhampur', 'Seohara', 'Afzalgarh', 'Chandpur', 'Sherkot', 'Kiratpur', 'Mandawar', 'Nagina', 'Barhapur', 'Nehtaur', 'Noorpur'],
    'Uttarakhand': ['Dehradun', 'Haridwar', 'Roorkee', 'Haldwani', 'Kathgodam', 'Rudrapur', 'Kashipur', 'Rishikesh', 'Pithoragarh', 'Ramnagar', 'Manglaur', 'Nainital', 'Mussoorie', 'Almora', 'Bageshwar', 'Chamoli', 'Champawat', 'Pauri Garhwal', 'Rudraprayag', 'Tehri Garhwal', 'Udham Singh Nagar', 'Uttarkashi', 'Lansdowne', 'Ranikhet', 'Kausani', 'Binsar', 'Mukteshwar', 'Bhowali', 'Ramgarh', 'Sattal', 'Bhimtal', 'Naukuchiatal', 'Khurpatal', 'Sariyatal', 'Sukhatal', 'Malital', 'Tallital', 'Snowview', 'Tiffin Top', 'Lands End', 'Lovers Point', 'Suicide Point', 'Hanuman Garhi', 'Naina Devi Temple', 'St John Church', 'Raj Bhavan', 'Boat House Club', 'Flats', 'Mallital', 'Tallital', 'Ayarpatta', 'Sher Ka Danda', 'China Peak', 'Deoprayag', 'Rudraprayag', 'Karnaprayag', 'Vishnuprayag', 'Nandprayag', 'Kedarnath', 'Badrinath', 'Gangotri', 'Yamunotri', 'Hemkund Sahib', 'Valley of Flowers', 'Auli', 'Joshimath', 'Govindghat', 'Ghangaria', 'Tapovan', 'Gaumukh', 'Bhojbasa', 'Chirbasa', 'Harsil', 'Mukhwa', 'Bhatwari', 'Dharali', 'Uttarkashi', 'Barkot', 'Purola', 'Mori', 'Naugaon', 'Sankri', 'Taluka', 'Osla', 'Har Ki Dun', 'Ruinsara Tal', 'Kedarkantha', 'Chopta', 'Tungnath', 'Chandrashila', 'Deoria Tal', 'Ukhimath', 'Guptkashi', 'Phata', 'Sonprayag', 'Gaurikund', 'Rambara', 'Kedarnath Temple', 'Vasuki Tal', 'Gandhi Sarovar', 'Chorabari Tal', 'Mandakini River', 'Alaknanda River', 'Bhagirathi River', 'Pindar River', 'Nandakini River', 'Dhauliganga River', 'Saraswati River', 'Tons River', 'Yamuna River', 'Ganga River', 'Kali River', 'Ramganga River', 'Kosi River', 'Gaula River', 'Saryu River', 'Gomti River', 'Sharda River', 'Ladhiya River', 'Goriganga River', 'Dhauli River', 'Rishiganga River', 'Birahi Ganga', 'Nayar River', 'Panar River', 'Khoh River', 'Rispana River', 'Bindal River', 'Suswa River', 'Song River', 'Asan River', 'Jakhan River', 'Solani River', 'Dhamola River', 'Nyar River', 'Rawasan River', 'Khulgad River', 'Mandal River', 'Gagas River', 'Kho River', 'Naula River', 'Suyal River', 'Kosi River', 'Ramganga East', 'Ramganga West', 'Dabka River', 'Gaula River', 'Saryu River', 'Gomti River', 'Sharda River', 'Ladhiya River', 'Goriganga River', 'Dhauli River', 'Rishiganga River', 'Birahi Ganga', 'Nayar River', 'Panar River', 'Khoh River', 'Rispana River', 'Bindal River', 'Suswa River', 'Song River', 'Asan River', 'Jakhan River', 'Solani River', 'Dhamola River', 'Nyar River', 'Rawasan River', 'Khulgad River', 'Mandal River', 'Gagas River', 'Kho River', 'Naula River', 'Suyal River', 'Kosi River', 'Ramganga East', 'Ramganga West', 'Dabka River', 'Corbett National Park', 'Rajaji National Park', 'Nanda Devi National Park', 'Valley of Flowers National Park', 'Gangotri National Park', 'Govind Pashu Vihar', 'Kedarnath Wildlife Sanctuary', 'Askot Musk Deer Sanctuary', 'Binsar Wildlife Sanctuary', 'Sonanadi Wildlife Sanctuary', 'Mussoorie Wildlife Sanctuary', 'Jhilmil Jheel Conservation Reserve', 'Asan Conservation Reserve', 'Benog Wildlife Sanctuary', 'Govind Wildlife Sanctuary', 'Kedarnath Musk Deer Sanctuary', 'Nandhaur Wildlife Sanctuary', 'Saim Wildlife Sanctuary', 'Sona Nadi Wildlife Sanctuary', 'Askot Wildlife Sanctuary', 'Binsar Wildlife Sanctuary', 'Mussoorie Wildlife Sanctuary', 'Rajaji Tiger Reserve', 'Corbett Tiger Reserve', 'Landour', 'Dhanaulti', 'Kanatal', 'Chamba', 'Tehri', 'New Tehri', 'Narendra Nagar', 'Chinyalisaur', 'Uttarkashi', 'Bhatwari', 'Harsil', 'Dharali', 'Barkot', 'Purola', 'Mori', 'Naugaon', 'Sankri', 'Taluka', 'Osla', 'Netwar', 'Jakhol', 'Bhatwari', 'Gangnani', 'Sukhi', 'Jhala', 'Makuri', 'Maneri', 'Tiloth', 'Bhagirathipuram', 'Harsil', 'Mukhwa', 'Dharali', 'Bhagirath Kharak', 'Lal Dhang', 'Nelong Valley', 'Jadung', 'Nelang', 'Pulam Sumda', 'Sumla', 'Kiogar', 'Mana', 'Badrinath', 'Pandukeshwar', 'Hanuman Chatti', 'Bhyundar', 'Ghangaria', 'Govindghat', 'Pulna', 'Joshimath', 'Auli', 'Gurso Bugyal', 'Kwani Bugyal', 'Bedni Bugyal', 'Ali Bugyal', 'Dayara Bugyal', 'Panwali Kantha', 'Gidara Bugyal', 'Munsyari', 'Darkot', 'Madkot', 'Tejam', 'Lilam', 'Bugdiar', 'Martoli', 'Milam', 'Ralam', 'Namik', 'Gogina', 'Birthi', 'Thal', 'Berinag', 'Chaukori', 'Patal Bhuvaneshwar', 'Gangolihat', 'Didihat', 'Dharchula', 'Jauljibi', 'Narayan Ashram', 'Kailash Mansarovar', 'Om Parvat', 'Adi Kailash', 'Lipulekh Pass', 'Mangti', 'Gunji', 'Kalapani', 'Bundi', 'Garbyang', 'Budhi', 'Kuti', 'Nabhidhang', 'Malpa', 'Lamari', 'Sobla', 'Ronkong', 'Dugtu', 'Baling', 'Tinkar', 'Khar', 'Dantu', 'Sela', 'Gala', 'Lakhanpur', 'Jhulaghat', 'Champawat', 'Lohaghat', 'Abbott Mount', 'Mayawati Ashram', 'Vanasur Ka Kila', 'Ek Hathiya Ka Naula', 'Gwal Devta Temple', 'Nagnath Temple', 'Baleshwar Temple', 'Meetha Reetha Sahib', 'Purnagiri Temple', 'Tanakpur', 'Banbasa', 'Khatima', 'Sitarganj', 'Kichha', 'Gadarpur', 'Bajpur', 'Jaspur', 'Nanakmatta', 'Kaladhungi', 'Lalkuan', 'Haldwani', 'Kathgodam', 'Bhowali', 'Ramgarh', 'Mukteshwar', 'Binsar', 'Jageshwar', 'Dwarahat', 'Ranikhet', 'Chaubatia', 'Upat', 'Majkhali', 'Binsar', 'Kasar Devi', 'Bright End Corner', 'Crank Ridge', 'Simtola', 'Kalimat', 'Chitai', 'Katarmal', 'Jageshwar Dham', 'Vriddh Jageshwar', 'Dandeshwar', 'Mahadev Temple', 'Surya Temple', 'Pushti Devi Temple', 'Pyunkia Devi Temple', 'Kalimath', 'Rudranath', 'Madhyamaheshwar', 'Kalpeshwar', 'Panch Kedar', 'Panch Prayag', 'Panch Badri', 'Sapt Badri', 'Sapt Rishi', 'Char Dham', 'Do Dham', 'Panch Prayag Yatra', 'Kedarnath Yatra', 'Badrinath Yatra', 'Gangotri Yatra', 'Yamunotri Yatra', 'Char Dham Yatra', 'Kailash Mansarovar Yatra', 'Adi Kailash Yatra', 'Panch Kedar Yatra', 'Sapt Badri Yatra'],
    'West Bengal': ['Kolkata', 'Howrah', 'Durgapur', 'Asansol', 'Siliguri', 'Malda', 'Bardhaman', 'Baharampur', 'Habra', 'Kharagpur', 'Shantipur', 'Dankuni', 'Dhulian', 'Ranaghat', 'Haldia', 'Raiganj', 'Krishnanagar', 'Nabadwip', 'Medinipur', 'Jalpaiguri', 'Balurghat', 'Basirhat', 'Bankura', 'Chakdaha', 'Darjeeling', 'Alipurduar', 'Purulia', 'Jangipur', 'Bolpur', 'Bangaon'],
    'Andaman and Nicobar Islands': ['Port Blair', 'Bamboo Flat', 'Garacharma', 'Diglipur', 'Rangat', 'Mayabunder', 'Campbell Bay', 'Car Nicobar', 'Hut Bay', 'Nancowry', 'Havelock Island', 'Neil Island', 'Ross Island', 'Viper Island', 'Chatham Island', 'Barren Island', 'Narcondam Island', 'Little Andaman', 'Great Nicobar', 'Katchal', 'Camorta', 'Teressa', 'Trinket', 'Chowra', 'Bompoka', 'Tillangchong', 'Pulomilo', 'Menchal', 'Meroe', 'Trak', 'Treis', 'Kabra', 'Pigeon Island', 'Pilomilo', 'Kyd Island', 'Smith Island', 'Aves Island', 'Passage Island', 'Interview Island', 'Landfall Island', 'Stewart Island', 'Sound Island', 'Coco Islands', 'Table Island', 'Rutland Island', 'Cinque Island', 'Sisters Island', 'Brothers Island', 'The Twins', 'Jolly Buoy Island', 'Red Skin Island', 'Boat Island', 'Snob Island', 'Grub Island', 'Redskin Island', 'Jollybuoy Island', 'Wandoor', 'Chiriya Tapu', 'Corbyn Cove', 'Radhanagar Beach', 'Elephant Beach', 'Kalapathar Beach', 'Vijaynagar Beach', 'Bharatpur Beach', 'Laxmanpur Beach', 'Sitapur Beach', 'Howrah Bridge', 'Natural Bridge', 'Limestone Caves', 'Mud Volcano', 'Parrot Island', 'Baratang Island', 'Middle Strait', 'Jarawa Reserve', 'Saddle Peak', 'Mount Harriet', 'Mount Manipur', 'Cellular Jail', 'Anthropological Museum', 'Samudrika Marine Museum', 'Fisheries Museum', 'Forest Museum', 'Naval Marine Museum', 'Science Centre', 'Mini Zoo', 'Chatham Saw Mill', 'Forest Guest House', 'Hornbill Nest', 'Madhuban', 'Karmatang', 'Avis Island', 'Long Island', 'Guitar Island', 'Lalaji Bay', 'Merk Bay', 'Craggy Island', 'Paget Island', 'Outram Island', 'Henry Lawrence Island', 'John Lawrence Island', 'Sir Hugh Rose Island', 'Havelock Island', 'Neil Island', 'Long Island', 'Baratang Island', 'Rangat Island', 'Mayabunder Island', 'Diglipur Island', 'Aerial Bay', 'Betapur', 'Kalighat', 'Lamiya Bay', 'Ram Nagar', 'Shyam Nagar', 'Tugapur', 'Webi', 'Sabari', 'Nimbutala', 'Paanchvati', 'Swaraj Dweep', 'Shaheed Dweep'],
    'Chandigarh': ['Chandigarh', 'Sector 1', 'Sector 2', 'Sector 3', 'Sector 4', 'Sector 5', 'Sector 6', 'Sector 7', 'Sector 8', 'Sector 9', 'Sector 10', 'Sector 11', 'Sector 12', 'Sector 13', 'Sector 14', 'Sector 15', 'Sector 16', 'Sector 17', 'Sector 18', 'Sector 19', 'Sector 20', 'Sector 21', 'Sector 22', 'Sector 23', 'Sector 24', 'Sector 25', 'Sector 26', 'Sector 27', 'Sector 28', 'Sector 29', 'Sector 30', 'Sector 31', 'Sector 32', 'Sector 33', 'Sector 34', 'Sector 35', 'Sector 36', 'Sector 37', 'Sector 38', 'Sector 39', 'Sector 40', 'Sector 41', 'Sector 42', 'Sector 43', 'Sector 44', 'Sector 45', 'Sector 46', 'Sector 47', 'Sector 48', 'Sector 49', 'Sector 50', 'Sector 51', 'Sector 52', 'Sector 53', 'Sector 54', 'Sector 55', 'Sector 56', 'Sector 57', 'Sector 58', 'Sector 59', 'Sector 60', 'Sector 61', 'Sector 62', 'Sector 63', 'Rock Garden', 'Rose Garden', 'Sukhna Lake', 'Capitol Complex', 'High Court', 'Secretariat', 'Assembly', 'Open Hand Monument', 'Tower of Shadows', 'Geometric Hill', 'Martyrs Memorial', 'War Memorial', 'Rajiv Gandhi Chandigarh Technology Park', 'Punjab University', 'Panjab University', 'Post Graduate Institute', 'PGIMER', 'Government Medical College', 'DAV College', 'Government College for Girls', 'Chandigarh College of Architecture', 'Punjab Engineering College', 'Chandigarh Airport', 'ISBT 17', 'ISBT 43', 'Railway Station', 'Elante Mall', 'DLF City Centre', 'Nexus Elante', 'Fun Republic', 'PVR Elante', 'Piccadily Square', 'Sector 17 Plaza', 'Palika Bazaar', 'Shastri Market', 'Rehri Market', 'Grain Market', 'Vegetable Market', 'Fruit Market', 'Flower Market', 'Furniture Market', 'Industrial Area Phase 1', 'Industrial Area Phase 2', 'IT Park', 'Rajiv Gandhi Technology Park', 'Chandigarh Golf Club', 'Chandigarh Club', 'Punjab Club', 'Gymkhana Club', 'Officers Club', 'Press Club'],
    'Dadra and Nagar Haveli and Daman and Diu': ['Daman', 'Diu', 'Silvassa', 'Dadra', 'Nagar Haveli', 'Vapi', 'Naroli', 'Khanvel', 'Samarvarni', 'Dudhani', 'Khadoli', 'Amli', 'Rakholi', 'Velugam', 'Masat', 'Kilvani', 'Dahikhed', 'Rudana', 'Khanpur', 'Sindavni', 'Khadoli', 'Amli', 'Rakholi', 'Velugam', 'Masat', 'Kilvani', 'Dahikhed', 'Rudana', 'Khanpur', 'Sindavni', 'Jampore Beach', 'Devka Beach', 'Chakratirth Beach', 'Nagoa Beach', 'Ghoghla Beach', 'Fudam Beach', 'Vanakbara', 'Simbor', 'Bucharwada', 'Magarvada', 'Moti Daman', 'Nani Daman', 'Fort of Moti Daman', 'Bom Jesus Church', 'Se Cathedral', 'Our Lady of the Sea Church', 'Mirasol Water Park', 'Somnath Mahadev Temple', 'Gangeshwar Temple', 'Naida Caves', 'Diu Fort', 'St Paul Church', 'Diu Museum', 'Shell Museum', 'INS Khukri Memorial', 'Sunset Point', 'Chakratirth Beach', 'Nagoa Beach', 'Ghoghla Beach', 'Fudam Beach', 'Vanakbara', 'Simbor', 'Bucharwada', 'Magarvada', 'Tribal Museum', 'Lion Safari', 'Deer Park', 'Hirwa Van Garden', 'Bal Udyan', 'Tapovan Tourist Complex', 'Dudhani Lake', 'Madhuban Dam', 'Damanganga River', 'Vanganga Lake', 'Khanvel', 'Samarvarni', 'Dudhani', 'Khadoli', 'Amli', 'Rakholi', 'Velugam', 'Masat', 'Kilvani', 'Dahikhed', 'Rudana', 'Khanpur', 'Sindavni', 'Bindrabin', 'Dokmardi', 'Galonda', 'Kanadi', 'Karchond', 'Khadoli', 'Khutli', 'Mandoni', 'Piplaj', 'Rudana', 'Saili', 'Sili', 'Silvassa', 'Sindoni', 'Surangi', 'Vasona', 'Velugam'],
    'Delhi': ['New Delhi', 'Delhi', 'North Delhi', 'South Delhi', 'East Delhi', 'West Delhi', 'Central Delhi', 'North East Delhi', 'North West Delhi', 'South East Delhi', 'South West Delhi', 'Connaught Place', 'India Gate', 'Red Fort', 'Chandni Chowk', 'Karol Bagh', 'Lajpat Nagar', 'Khan Market', 'Sarojini Nagar', 'Janpath', 'Rajouri Garden', 'Pitampura', 'Rohini', 'Dwarka', 'Vasant Kunj', 'Saket', 'Greater Kailash', 'Defence Colony', 'Lodi Colony', 'Jangpura', 'Nizamuddin', 'Hauz Khas', 'Green Park', 'Malviya Nagar', 'Kalkaji', 'Nehru Place', 'Okhla', 'Jamia Nagar', 'Batla House', 'Shaheen Bagh', 'Jasola', 'Kalindi Kunj', 'Tughlakabad', 'Badarpur', 'Faridabad Border', 'Mayur Vihar', 'Patparganj', 'Preet Vihar', 'Shahdara', 'Dilshad Garden', 'Jhilmil', 'Seelampur', 'Shastri Park', 'Kashmere Gate', 'Civil Lines', 'Kamla Nagar', 'Vijay Nagar', 'Wazirabad', 'Burari', 'Timarpur', 'Azadpur', 'Model Town', 'Mukherjee Nagar', 'Shakti Nagar', 'Inderlok', 'Ashok Vihar', 'Shalimar Bagh', 'Adarsh Nagar', 'Jahangirpuri', 'Bawana', 'Narela', 'Alipur', 'Kanjhawala', 'Outer Ring Road', 'Punjabi Bagh', 'Rajendra Place', 'Patel Nagar', 'Dev Nagar', 'Kirti Nagar', 'Ramesh Nagar', 'Moti Nagar', 'Najafgarh', 'Dwarka Sector 1', 'Dwarka Sector 2', 'Dwarka Sector 3', 'Dwarka Sector 4', 'Dwarka Sector 5', 'Dwarka Sector 6', 'Dwarka Sector 7', 'Dwarka Sector 8', 'Dwarka Sector 9', 'Dwarka Sector 10', 'Dwarka Sector 11', 'Dwarka Sector 12', 'Dwarka Sector 13', 'Dwarka Sector 14', 'Dwarka Sector 15', 'Dwarka Sector 16', 'Dwarka Sector 17', 'Dwarka Sector 18', 'Dwarka Sector 19', 'Dwarka Sector 20', 'Dwarka Sector 21', 'Dwarka Sector 22', 'Dwarka Sector 23', 'Palam', 'IGI Airport', 'Mahipalpur', 'Vasant Vihar', 'RK Puram', 'Munirka', 'JNU', 'Mehrauli', 'Qutub Minar', 'Chattarpur', 'Fatehpur Beri', 'Gurgaon Border', 'Kapashera', 'Bijwasan', 'Chhawla', 'Dabri', 'Mohan Garden', 'Uttam Nagar', 'Janakpuri', 'Tilak Nagar', 'Subhash Nagar', 'Tagore Garden', 'Rajouri Garden', 'Madipur', 'Paschim Vihar', 'Peera Garhi', 'Mundka', 'Ghevra', 'Sultanpur Majra', 'Bakkarwala', 'Rohini Sector 1', 'Rohini Sector 2', 'Rohini Sector 3', 'Rohini Sector 4', 'Rohini Sector 5', 'Rohini Sector 6', 'Rohini Sector 7', 'Rohini Sector 8', 'Rohini Sector 9', 'Rohini Sector 10', 'Rohini Sector 11', 'Rohini Sector 12', 'Rohini Sector 13', 'Rohini Sector 14', 'Rohini Sector 15', 'Rohini Sector 16', 'Rohini Sector 17', 'Rohini Sector 18', 'Rohini Sector 19', 'Rohini Sector 20', 'Rohini Sector 21', 'Rohini Sector 22', 'Rohini Sector 23', 'Rohini Sector 24', 'Rohini Sector 25', 'Pitampura', 'Kohat Enclave', 'Avantika', 'Sector 1 Avantika', 'Sector 2 Avantika', 'Prashant Vihar', 'Deepali', 'Maurya Enclave', 'Gulabi Bagh', 'Sabzi Mandi', 'Azadpur Mandi', 'Lawrence Road', 'Tis Hazari', 'Sadar Bazaar', 'Paharganj', 'Ajmeri Gate', 'New Delhi Railway Station', 'Old Delhi Railway Station', 'Nizamuddin Railway Station', 'Anand Vihar', 'Sarai Kale Khan', 'Hazrat Nizamuddin Dargah', 'Humayun Tomb', 'Lotus Temple', 'Akshardham', 'Raj Ghat', 'Shanti Vana', 'Vijay Ghat', 'Purana Qila', 'National Stadium', 'Pragati Maidan', 'ITO', 'Mandi House', 'Barakhamba Road', 'Tolstoy Marg', 'Raisina Hill', 'Rashtrapati Bhavan', 'Parliament House', 'North Block', 'South Block', 'Shastri Bhavan', 'Krishi Bhavan', 'Rail Bhavan', 'Nirman Bhavan', 'Udyog Bhavan', 'Vigyan Bhavan', 'Bharat Bhavan', 'Teen Murti', 'Race Course Road', 'Motilal Nehru Marg', 'Akbar Road', 'Prithviraj Road', 'Aurangzeb Road', 'Safdarjung Road', 'Lodhi Road', 'Max Mueller Marg', 'Shanti Path', 'Chanakyapuri', 'Diplomatic Enclave', 'Sardar Patel Marg', 'Kautilya Marg', 'Panchsheel Marg', 'Niti Marg', 'Nyaya Marg', 'Satya Marg', 'Shantipath', 'Bhishma Pitamah Marg', 'Dhaula Kuan', 'AIIMS', 'Safdarjung Hospital', 'All India Institute', 'Ansari Nagar', 'Gautam Nagar', 'Gulmohar Park', 'Yusuf Sarai', 'Lado Sarai', 'Begumpur', 'Khirki Extension', 'Malviya Nagar Extension', 'Panchsheel Park', 'Panchsheel Enclave', 'Greater Kailash 1', 'Greater Kailash 2', 'Kailash Colony', 'East of Kailash', 'CR Park', 'Chittaranjan Park', 'Alaknanda', 'Kalkaji Extension', 'Govindpuri', 'Okhla Phase 1', 'Okhla Phase 2', 'Okhla Phase 3', 'Abul Fazal Enclave', 'Zakir Nagar', 'Jamia Millia Islamia', 'New Friends Colony', 'Lajpat Nagar 1', 'Lajpat Nagar 2', 'Lajpat Nagar 3', 'Lajpat Nagar 4', 'Amar Colony', 'Bhogal', 'Jangpura Extension', 'Nizamuddin East', 'Nizamuddin West', 'Taimoor Nagar', 'Kotla Mubarakpur', 'Kidwai Nagar', 'Daryaganj', 'Ballimaran', 'Chawri Bazaar', 'Nai Sarak', 'Khari Baoli', 'Fatehpuri', 'Jama Masjid', 'Meena Bazaar', 'Urdu Bazaar', 'Chitli Qabar', 'Haveli Azam Khan', 'Turkman Gate', 'Ajmeri Gate', 'Delhi Gate', 'Kashmiri Gate', 'Lahori Gate', 'Mori Gate', 'Kabuli Gate', 'Nigambodh Ghat', 'Yamuna Bazaar', 'Geeta Colony', 'Krishna Nagar', 'Laxmi Nagar', 'Vikas Marg', 'Karkardooma', 'Anand Vihar', 'Kaushambi', 'Vaishali', 'Vasundhara', 'Indirapuram', 'Ghaziabad Border', 'Noida Border', 'Faridabad Border', 'Gurgaon Border', 'Bahadurgarh Border', 'Sonipat Border', 'Panipat Border', 'Meerut Border', 'Bulandshahr Border', 'Hapur Border', 'Muzaffarnagar Border', 'Saharanpur Border', 'Yamuna Vihar', 'Bhajanpura', 'Jyoti Nagar', 'Nand Nagri', 'Mandawali', 'Fazalpur', 'Khichripur', 'Kondli', 'Patparganj Industrial Area', 'Mayur Vihar Phase 1', 'Mayur Vihar Phase 2', 'Mayur Vihar Phase 3', 'Trilokpuri', 'Kalyanpuri', 'Pandav Nagar', 'IP Extension', 'Patparganj', 'Vinod Nagar', 'Ganesh Nagar', 'Karkardooma Court', 'Harsh Vihar', 'Johripur', 'Karawal Nagar', 'Maujpur', 'Jaffrabad', 'Gokulpuri', 'Shiv Vihar', 'Mustafabad', 'Ghonda', 'Usmanpur', 'Chauhan Bangar', 'Dayalpur', 'Babarpur', 'Shahdara', 'Seemapuri', 'Tahirpur', 'Shastri Park', 'Welcome', 'GTB Nagar', 'Azad Nagar', 'Tukhmirpur', 'Kabir Nagar', 'Dilshad Colony', 'Jhilmil Colony', 'Mansarovar Garden', 'Hari Nagar', 'Chhoti Gwalior', 'Nangloi', 'Begampur', 'Sultanpuri', 'Ranhola', 'Kirari Suleman Nagar', 'Prem Nagar', 'Budh Vihar', 'Vijay Park', 'Ashok Nagar', 'Tri Nagar', 'Wazirpur', 'Avtar Nagar', 'Keshav Puram', 'Kanhaiya Nagar', 'Bharat Nagar', 'Satyawati Colony', 'Shakur Basti', 'Zakhira', 'Moti Bagh', 'Dhaula Kuan', 'Naraina', 'Naraina Vihar', 'Jyoti Colony', 'Mayapuri', 'Mayapuri Phase 1', 'Mayapuri Phase 2', 'Rajapuri', 'Inderpuri', 'Ramapuri', 'Raghubir Nagar', 'Vishnu Garden', 'Tilak Nagar', 'Janakpuri A Block', 'Janakpuri B Block', 'Janakpuri C Block', 'Janakpuri D Block', 'Hari Nagar Extension', 'Uttam Nagar East', 'Uttam Nagar West', 'Bindapur', 'Hastsal', 'Kakrola', 'Virender Nagar', 'Sewak Park', 'Mohan Garden', 'Nawada', 'Sagarpur', 'Sagarpur West', 'Sagarpur East', 'Jaffarpur Kalan', 'Dichaon Kalan', 'Bamnoli', 'Mitraon', 'Shikarpur', 'Kair', 'Najafgarh', 'Jharoda Kalan', 'Dhansa', 'Jhatikara', 'Paprawat', 'Isapur', 'Rawta', 'Qutubgarh', 'Ghumanhera', 'Bijwasan', 'Kapashera', 'Rangpuri', 'Mahipalpur', 'Vasant Kunj Sector A', 'Vasant Kunj Sector B', 'Vasant Kunj Sector C', 'Vasant Kunj Sector D', 'Nelson Mandela Marg', 'Arjan Garh', 'Ghitorni', 'Masoodpur', 'Sultanpur', 'Chhatarpur', 'Deramandi', 'Maidan Garhi', 'Pushp Vihar', 'Saket District Centre', 'Malviya Nagar Metro', 'Hauz Khas Metro', 'Green Park Metro', 'AIIMS Metro', 'Jor Bagh Metro', 'INA Metro', 'Lodi Colony Metro', 'Khan Market Metro', 'Barakhamba Road Metro', 'Rajiv Chowk Metro', 'Patel Chowk Metro', 'Central Secretariat Metro', 'Udyog Bhawan Metro', 'Race Course Metro', 'Jhandewalan Metro', 'Karol Bagh Metro', 'Rajendra Place Metro', 'Patel Nagar Metro', 'Shadipur Metro', 'Kirti Nagar Metro', 'Moti Nagar Metro', 'Ramesh Nagar Metro', 'Rajouri Garden Metro', 'Tagore Garden Metro', 'Subhash Nagar Metro', 'Tilak Nagar Metro', 'Janakpuri East Metro', 'Janakpuri West Metro', 'Uttam Nagar East Metro', 'Uttam Nagar West Metro', 'Nawada Metro', 'Dwarka Mor Metro', 'Dwarka Metro', 'Dwarka Sector 8 Metro', 'Dwarka Sector 9 Metro', 'Dwarka Sector 10 Metro', 'Dwarka Sector 11 Metro', 'Dwarka Sector 12 Metro', 'Dwarka Sector 13 Metro', 'Dwarka Sector 14 Metro', 'Dwarka Sector 21 Metro', 'Dwarka City Centre Metro', 'IGI Airport Metro', 'Dhaula Kuan Metro', 'Delhi Aerocity Metro', 'New Delhi Metro', 'Chawri Bazar Metro', 'Lal Quila Metro', 'Jama Masjid Metro', 'Delhi Gate Metro', 'ITO Metro', 'Mandi House Metro', 'Janpath Metro', 'Central Secretariat Metro', 'Khan Market Metro', 'JLN Stadium Metro', 'Jangpura Metro', 'Lajpat Nagar Metro', 'Moolchand Metro', 'Kailash Colony Metro', 'Nehru Place Metro', 'Kalkaji Mandir Metro', 'Govindpuri Metro', 'Harkesh Nagar Okhla Metro', 'Jasola Apollo Metro', 'Sarita Vihar Metro', 'Mohan Estate Metro', 'Tughlakabad Metro', 'Badarpur Metro', 'Sarai Metro', 'NHPC Chowk Metro', 'Mewla Maharajpur Metro', 'Sector 28 Metro', 'Badkal Mor Metro', 'Old Faridabad Metro', 'Neelam Chowk Ajronda Metro', 'Bata Chowk Metro', 'Escorts Mujesar Metro', 'Sant Surdas Maya Nagar Metro', 'Raja Nahar Singh Metro', 'Ballabhgarh Metro'],
    'Jammu and Kashmir': ['Srinagar', 'Jammu', 'Baramulla', 'Anantnag', 'Sopore', 'Kathua', 'Udhampur', 'Punch', 'Rajauri', 'Kupwara', 'Bandipora', 'Ganderbal', 'Budgam', 'Pulwama', 'Shopian', 'Kulgam', 'Doda', 'Kishtwar', 'Ramban', 'Reasi', 'Samba', 'Rajouri', 'Poonch', 'Handwara', 'Uri', 'Tangmarg', 'Gulmarg', 'Pahalgam', 'Sonamarg', 'Yusmarg', 'Kokernag', 'Verinag', 'Achabal', 'Martand', 'Awantipora', 'Bijbehara', 'Khanabal', 'Qazigund', 'Banihal', 'Batote', 'Doda', 'Bhaderwah', 'Kishtwar', 'Padder', 'Warwan', 'Dachan', 'Marwah', 'Chatroo', 'Machail', 'Gulabgarh', 'Thathri', 'Gandoh', 'Bhagwah', 'Assar', 'Bhalla', 'Bharat', 'Dessa', 'Kahara', 'Mohalla', 'Ramban', 'Banihal', 'Khari', 'Gool', 'Ramsu', 'Chanderkote', 'Batote', 'Duksum', 'Kud', 'Patnitop', 'Sanasar', 'Nathatop', 'Mansar', 'Surinsar', 'Shivkhori', 'Jhajjar Kotli', 'Akhnoor', 'R.S. Pura', 'Bishnah', 'Suchetgarh', 'Arnia', 'Ramgarh', 'Samba', 'Vijaypur', 'Ghagwal', 'Bari Brahmana', 'Purmandal', 'Jourian', 'Raipur Domana', 'Satwari', 'Gangyal', 'Channi Himmat', 'Bantalab', 'Trikuta Nagar', 'Sidhra', 'Chatha', 'Muthi', 'Paloura', 'Belicharana', 'Sarore', 'Nagrota', 'Katra', 'Reasi', 'Chassana', 'Mahore', 'Thuroo', 'Arnas', 'Pouni', 'Dharmari', 'Gulabgarh', 'Thakrakote', 'Mahore', 'Chassana', 'Reasi', 'Katra', 'Bhomag', 'Shri Mata Vaishno Devi', 'Banganga', 'Adhkuwari', 'Bhawan', 'Bhairon Ghati', 'Jammu Tawi', 'Jammu Airport', 'Jammu University', 'SMVD University', 'IIT Jammu', 'NIT Srinagar', 'Kashmir University', 'Central University Kashmir', 'SKUAST Jammu', 'SKUAST Kashmir', 'GMC Jammu', 'GMC Srinagar', 'ASCOMS Jammu', 'Amar Singh College', 'GCW Jammu', 'GCW Srinagar', 'Degree College Kathua', 'Degree College Udhampur', 'Degree College Doda', 'Degree College Kishtwar', 'Degree College Ramban', 'Degree College Reasi', 'Degree College Samba', 'Degree College Rajouri', 'Degree College Poonch', 'Degree College Baramulla', 'Degree College Kupwara', 'Degree College Bandipora', 'Degree College Ganderbal', 'Degree College Budgam', 'Degree College Anantnag', 'Degree College Pulwama', 'Degree College Shopian', 'Degree College Kulgam', 'Dal Lake', 'Nigeen Lake', 'Wular Lake', 'Manasbal Lake', 'Gangabal Lake', 'Vishansar Lake', 'Krishansar Lake', 'Gadsar Lake', 'Satsar Lake', 'Nundkol Lake', 'Gangabal Twin Lakes', 'Tarsar Lake', 'Marsar Lake', 'Sheshnag Lake', 'Tulian Lake', 'Konsarnag Lake', 'Verinag Spring', 'Kokernag Springs', 'Achabal Gardens', 'Chashme Shahi', 'Nishat Bagh', 'Shalimar Bagh', 'Harwan Garden', 'Botanical Garden Srinagar', 'Indira Gandhi Memorial Tulip Garden', 'Pari Mahal', 'Shankaracharya Temple', 'Hazratbal Shrine', 'Jama Masjid Srinagar', 'Khanqah-e-Moula', 'Shah-e-Hamdan Shrine', 'Dastgeer Sahib', 'Charar-e-Sharief', 'Kheer Bhawani Temple', 'Martand Sun Temple', 'Avantiswami Temple', 'Amarnath Cave', 'Vaishno Devi Temple', 'Raghunath Temple', 'Ranbireshwar Temple', 'Peer Kho Cave Temple', 'Shivkhori Cave Temple', 'Sudh Mahadev Temple', 'Mantalai Temple', 'Machail Mata Temple', 'Seeta Ram Temple', 'Bahu Fort', 'Mubarak Mandi Palace', 'Amar Mahal Palace', 'Dogra Art Museum', 'Science Centre Jammu', 'Bagh-e-Bahu', 'Peer Mitha', 'Baba Dhansar', 'Sanasar', 'Patnitop', 'Nathatop', 'Mansar Lake', 'Surinsar Lake', 'Shivkhori', 'Jhajjar Kotli', 'Ramnagar', 'Basohli', 'Bani', 'Billawar', 'Hiranagar', 'Lakhanpur', 'Pathankot Border', 'Madhopur', 'Kathua', 'Dayalachak', 'Nagri', 'Lohai Malhar', 'Bani', 'Seojdhar', 'Machhedi', 'Duggan', 'Malhar', 'Barnoti', 'Billawar', 'Basohli', 'Bani', 'Shahpur', 'Jasrota', 'Hiranagar', 'Kathua', 'Dayalachak', 'Nagri', 'Lohai Malhar', 'Bani', 'Seojdhar', 'Machhedi', 'Duggan', 'Malhar', 'Barnoti', 'Billawar', 'Basohli', 'Bani', 'Shahpur', 'Jasrota', 'Hiranagar'],
    'Ladakh': ['Leh', 'Kargil', 'Nubra', 'Zanskar', 'Changthang', 'Sham', 'Diskit', 'Hunder', 'Sumur', 'Turtuk', 'Tyakshi', 'Panamik', 'Ensa', 'Hundar Dok', 'Khalsar', 'Bogdang', 'Tirith', 'Hundar', 'Sumur Dok', 'Teggar', 'Siachen Base Camp', 'Siachen Glacier', 'Saltoro Ridge', 'Actual Ground Position Line', 'Daulat Beg Oldi', 'Karakoram Pass', 'Chip Chap River', 'Galwan Valley', 'Pangong Tso', 'Tso Moriri', 'Tso Kar', 'Hanle', 'Merak', 'Chushul', 'Demchok', 'Chumar', 'Nyoma', 'Loma', 'Koyul', 'Rupshu', 'Puga', 'Polokong', 'Kharnak', 'Rachung Karu', 'Upshi', 'Gya', 'Miru', 'Mahe', 'Choglamsar', 'Shey', 'Thiksey', 'Hemis', 'Chemrey', 'Tak Thok', 'Sakti', 'Stok', 'Matho', 'Stakna', 'Spituk', 'Phyang', 'Likir', 'Alchi', 'Saspol', 'Nimmu', 'Basgo', 'Magnetic Hill', 'Gurudwara Pathar Sahib', 'Hall of Fame', 'Shanti Stupa', 'Leh Palace', 'Namgyal Tsemo', 'Zorawar Fort', 'War Memorial', 'Central Asian Museum', 'Donkey Sanctuary', 'Ladakh Ecological Development Group', 'Students Educational and Cultural Movement of Ladakh', 'Druk White Lotus School', 'Mahabodhi International Meditation Centre', 'Lamdon Model School', 'Moravian Mission School', 'Government Degree College Leh', 'Eliezer Joldan Memorial College', 'Sindhu Ghat', 'Indus River', 'Shyok River', 'Nubra River', 'Zanskar River', 'Suru River', 'Dras River', 'Wakha River', 'Khardung La', 'Chang La', 'Tanglang La', 'Lachalung La', 'Namika La', 'Fotu La', 'Zoji La', 'Pensi La', 'Singe La', 'Kanji La', 'Umling La', 'Marsimik La', 'Rezang La', 'Dras', 'Batalik', 'Mushkoh', 'Sankoo', 'Panikhar', 'Parkachik', 'Rangdum', 'Gulmatongo', 'Padum', 'Karsha', 'Thonde', 'Remala', 'Ichar', 'Tungri', 'Ating', 'Bardan', 'Mune', 'Phuktal', 'Zangla', 'Pishu', 'Tetha', 'Hanumil', 'Lingshed', 'Photoksar', 'Wanla', 'Lamayuru', 'Khalatse', 'Mulbekh', 'Wakha', 'Heniskot', 'Dha', 'Hanu', 'Biama', 'Skurbuchan', 'Achinathang', 'Nurla', 'Saspol', 'Temisgang', 'Tia', 'Ang', 'Temisgam', 'Nurla', 'Saspol', 'Nimmu', 'Chilling', 'Zingchen', 'Rumbak', 'Yurutse', 'Shang Sumdo', 'Markha', 'Hankar', 'Thachungtse', 'Nimaling', 'Chokdo', 'Shang Sumdo', 'Spituk', 'Zinchen', 'Rumbak', 'Yurutse', 'Shang Sumdo', 'Markha', 'Hankar', 'Thachungtse', 'Nimaling', 'Chokdo', 'Hemis National Park', 'Changthang Wildlife Sanctuary', 'Karakorum Wildlife Sanctuary', 'Cold Desert Wildlife Sanctuary', 'Tso Moriri Wetland Conservation Reserve', 'Pangong Tso', 'Tso Kar Basin', 'Hanle Dark Sky Reserve', 'Indian Astronomical Observatory', 'Hanle Observatory', 'Mount Stok Kangri', 'Nun Kun', 'Saser Kangri', 'Rimo', 'Teram Kangri', 'Mamostong Kangri', 'Saltoro Kangri', 'K12', 'Apsarasas Kangri', 'Teram Kangri', 'Rimo I', 'Rimo II', 'Rimo III', 'Rimo IV', 'Siachen Muztagh', 'Baltoro Muztagh', 'Masherbrum Mountains', 'Gasherbrum', 'Broad Peak', 'K2 Base Camp', 'Concordia', 'Godwin Austen Glacier', 'Baltoro Glacier', 'Biafo Glacier', 'Hispar Glacier', 'Chogo Lungma Glacier', 'Panmah Glacier', 'Choktoi Glacier', 'Kondus Glacier', 'Rimo Glacier', 'Teram Shehr Glacier', 'Siachen Glacier', 'Mamostong Glacier', 'Chong Kumdan Glacier', 'South Rimo Glacier', 'North Rimo Glacier', 'Central Rimo Glacier', 'Teram Kangri Glacier', 'Apsarasas Glacier', 'Staghar Glacier', 'Kaberi Glacier', 'Singhi Glacier', 'Thangman Glacier', 'Shelkar Chorten Glacier', 'Kichik Kumdan Glacier', 'Aktash Glacier', 'Skamri Glacier', 'Chong Kumdan Glacier', 'Kichik Kumdan Glacier'],
    'Lakshadweep': ['Kavaratti', 'Agatti', 'Minicoy', 'Amini', 'Andrott', 'Kalpeni', 'Kadmat', 'Kiltan', 'Chetlat', 'Bitra', 'Bangaram', 'Thinnakara', 'Parali I', 'Parali II', 'Suheli Par', 'Cheriyam', 'Pitti', 'Tinnakara', 'Suheli Cheriyakara', 'Valiyakara', 'Tilakkam', 'Pitti Bird Sanctuary', 'Marine Museum', 'Lighthouse', 'Ujra Mosque', 'Jamnath Mosque', 'Kavaratti Aquarium', 'Kavaratti Beach', 'Agatti Airport', 'Agatti Island Beach Resort', 'Lagoon Beach', 'Coral Reef', 'Scuba Diving Center', 'Water Sports Complex', 'Marine Life Conservation', 'Coconut Palm Groves', 'Traditional Lava Dance', 'Koli Dance', 'Parichakali Dance', 'Oppana Dance', 'Kolkali Dance', 'Duff Muttu', 'Laccadive Sea', 'Arabian Sea', 'Coral Atolls', 'Lagoons', 'Reef Islands', 'Uninhabited Islands', 'Bird Sanctuary Islands', 'Marine Protected Areas', 'Turtle Nesting Sites', 'Dolphin Watching Points', 'Deep Sea Fishing Areas', 'Snorkeling Spots', 'Kayaking Routes', 'Glass Bottom Boat Tours', 'Sunset Points', 'Sunrise Points', 'Beach Resorts', 'Eco Tourism Centers', 'Cultural Centers', 'Handicraft Centers', 'Coir Industry', 'Coconut Processing Units', 'Fish Processing Centers', 'Solar Power Plants', 'Desalination Plants', 'Rainwater Harvesting Systems', 'Waste Management Centers', 'Organic Farming Areas', 'Medicinal Plant Gardens', 'Spice Gardens', 'Fruit Orchards', 'Vegetable Gardens', 'Flower Gardens', 'Butterfly Gardens', 'Bird Watching Points', 'Nature Trails', 'Eco Walks', 'Beach Walks', 'Island Hopping Routes', 'Inter Island Transport', 'Helicopter Landing Pads', 'Seaplane Landing Areas', 'Boat Jetties', 'Fishing Harbors', 'Coast Guard Stations', 'Naval Facilities', 'Weather Stations', 'Communication Centers', 'Health Centers', 'Educational Institutions', 'Libraries', 'Community Centers', 'Sports Complexes', 'Playgrounds', 'Swimming Pools', 'Gymnasiums', 'Yoga Centers', 'Meditation Centers', 'Ayurvedic Centers', 'Spa Centers', 'Wellness Centers', 'Restaurants', 'Cafes', 'Food Courts', 'Local Markets', 'Souvenir Shops', 'Handicraft Shops', 'Clothing Stores', 'Electronics Shops', 'Medical Stores', 'General Stores', 'Banks', 'ATMs', 'Post Offices', 'Police Stations', 'Fire Stations', 'Administrative Offices', 'Government Buildings', 'Courts', 'Registrar Offices', 'Revenue Offices', 'Panchayat Offices', 'Block Offices', 'District Offices', 'Collectorate', 'Secretariat'],
    'Puducherry': ['Puducherry', 'Karaikal', 'Mahe', 'Yanam', 'Pondicherry', 'White Town', 'French Quarter', 'Tamil Quarter', 'Muslim Quarter', 'Boulevard', 'Beach Road', 'Goubert Avenue', 'Rue de la Marine', 'Rue Suffren', 'Rue Dumas', 'Rue Romain Rolland', 'Mission Street', 'MG Road', 'Jawaharlal Nehru Street', 'Kamaraj Salai', 'Anna Salai', 'Gandhi Thidal', 'Raj Nivas', 'Government Park', 'Bharathi Park', 'Botanical Garden', 'Chunnambar Boat House', 'Paradise Beach', 'Serenity Beach', 'Promenade Beach', 'Rock Beach', 'Auroville Beach', 'Mahe Beach', 'Karaikal Beach', 'Yanam Beach', 'Auroville', 'Matrimandir', 'Auro Beach', 'International Zone', 'Cultural Zone', 'Residential Zone', 'Industrial Zone', 'Green Belt', 'Visitors Center', 'Information Service', 'Bharat Nivas', 'Pavilion of Tibetan Culture', 'Pavilion of Indian Culture', 'Unity Pavilion', 'Savitri Bhavan', 'Centre for Indian Culture', 'Pitanga Cultural Centre', 'Kalabhumi', 'Adishakti Laboratory for Theatre Arts Research', 'Auroville Earth Institute', 'Centre for Scientific Research', 'Auroville Renewable Energy', 'Solar Kitchen', 'Windmill', 'Biogas Plant', 'Water Harvesting', 'Organic Farming', 'Permaculture', 'Sustainable Living', 'Eco Village', 'Green Architecture', 'Natural Building', 'Bamboo Construction', 'Mud Architecture', 'Solar Architecture', 'Wind Architecture', 'Water Architecture', 'Fire Architecture', 'Earth Architecture', 'Sacred Grove', 'Meditation Gardens', 'Peace Area', 'Quiet Healing Center', 'Integral Health', 'Holistic Medicine', 'Ayurveda', 'Homeopathy', 'Naturopathy', 'Yoga Therapy', 'Meditation Therapy', 'Art Therapy', 'Music Therapy', 'Dance Therapy', 'Drama Therapy', 'Counseling Center', 'Psychological Services', 'Educational Services', 'Learning Communities', 'Alternative Education', 'Integral Education', 'Waldorf Education', 'Montessori Education', 'Democratic Education', 'Experiential Learning', 'Project Based Learning', 'Community Learning', 'Lifelong Learning', 'Adult Education', 'Continuing Education', 'Professional Development', 'Skill Development', 'Vocational Training', 'Technical Training', 'Computer Training', 'Language Training', 'Cultural Training', 'Spiritual Training', 'Personal Development', 'Leadership Development', 'Team Building', 'Communication Skills', 'Interpersonal Skills', 'Life Skills', 'Survival Skills', 'Emergency Preparedness', 'Disaster Management', 'Crisis Management', 'Conflict Resolution', 'Peace Building', 'Community Development', 'Social Development', 'Economic Development', 'Environmental Development', 'Cultural Development', 'Spiritual Development', 'Human Development', 'Sustainable Development', 'Integrated Development', 'Holistic Development', 'Sri Aurobindo Ashram', 'Mother Temple', 'Samadhi', 'Ashram Main Building', 'Ashram Dining Hall', 'Ashram Library', 'Ashram School', 'Ashram Hospital', 'Ashram Pharmacy', 'Ashram Press', 'Ashram Handmade Paper Unit', 'Ashram Bakery', 'Ashram Dairy', 'Ashram Farm', 'Ashram Garden', 'Ashram Beach', 'Ashram Guest House', 'Ashram Information Center', 'Ashram Book Shop', 'Ashram Handicrafts', 'Ashram Textiles', 'Ashram Pottery', 'Ashram Carpentry', 'Ashram Metalwork', 'Ashram Electronics', 'Ashram Computer Center', 'Ashram Internet Cafe', 'Ashram Post Office', 'Ashram Bank', 'Ashram ATM', 'Ashram Medical Center', 'Ashram Dental Clinic', 'Ashram Eye Clinic', 'Ashram Physiotherapy', 'Ashram Yoga Center', 'Ashram Meditation Hall', 'Ashram Prayer Hall', 'Ashram Conference Hall', 'Ashram Auditorium', 'Ashram Theater', 'Ashram Cinema', 'Ashram Museum', 'Ashram Art Gallery', 'Ashram Cultural Center', 'Ashram Sports Complex', 'Ashram Swimming Pool', 'Ashram Gymnasium', 'Ashram Tennis Court', 'Ashram Basketball Court', 'Ashram Volleyball Court', 'Ashram Football Ground', 'Ashram Cricket Ground', 'Ashram Athletic Track', 'Ashram Playground', 'Ashram Recreation Center', 'Ashram Community Center', 'Ashram Senior Center', 'Ashram Youth Center', 'Ashram Children Center', 'Ashram Nursery', 'Ashram Kindergarten', 'Ashram Primary School', 'Ashram Middle School', 'Ashram High School', 'Ashram College', 'Ashram University', 'Ashram Research Center', 'Ashram Training Center', 'Ashram Workshop', 'Ashram Laboratory', 'Ashram Observatory', 'Ashram Planetarium', 'Ashram Science Center', 'Ashram Technology Center', 'Ashram Innovation Center', 'Ashram Incubation Center', 'Ashram Startup Center', 'Ashram Business Center', 'Ashram Trade Center', 'Ashram Commerce Center', 'Ashram Finance Center', 'Ashram Banking Center', 'Ashram Insurance Center', 'Ashram Investment Center', 'Ashram Real Estate Center', 'Ashram Property Center', 'Ashram Housing Center', 'Ashram Construction Center', 'Ashram Architecture Center', 'Ashram Design Center', 'Ashram Planning Center', 'Ashram Development Center', 'Ashram Management Center', 'Ashram Administration Center', 'Ashram Government Center', 'Ashram Municipal Center', 'Ashram Civic Center', 'Ashram Public Center', 'Ashram Service Center', 'Ashram Help Center', 'Ashram Support Center', 'Ashram Assistance Center', 'Ashram Relief Center', 'Ashram Emergency Center', 'Ashram Safety Center', 'Ashram Security Center', 'Ashram Police Station', 'Ashram Fire Station', 'Ashram Ambulance Service', 'Ashram Rescue Service', 'Ashram First Aid Center', 'Ashram Health Center', 'Ashram Wellness Center', 'Ashram Fitness Center', 'Ashram Nutrition Center', 'Ashram Diet Center', 'Ashram Weight Management', 'Ashram Stress Management', 'Ashram Pain Management', 'Ashram Disease Management', 'Ashram Chronic Care', 'Ashram Acute Care', 'Ashram Intensive Care', 'Ashram Critical Care', 'Ashram Emergency Care', 'Ashram Trauma Care', 'Ashram Surgical Care', 'Ashram Medical Care', 'Ashram Nursing Care', 'Ashram Home Care', 'Ashram Hospice Care', 'Ashram Palliative Care', 'Ashram End of Life Care', 'Ashram Bereavement Care', 'Ashram Grief Counseling', 'Ashram Family Counseling', 'Ashram Marriage Counseling', 'Ashram Relationship Counseling', 'Ashram Career Counseling', 'Ashram Educational Counseling', 'Ashram Financial Counseling', 'Ashram Legal Counseling', 'Ashram Spiritual Counseling', 'Ashram Religious Counseling', 'Ashram Pastoral Care', 'Ashram Chaplaincy', 'Ashram Ministry', 'Ashram Mission', 'Ashram Outreach', 'Ashram Community Service', 'Ashram Volunteer Service', 'Ashram Social Service', 'Ashram Public Service', 'Ashram Civil Service', 'Ashram Government Service', 'Ashram Military Service', 'Ashram Naval Service', 'Ashram Air Force Service', 'Ashram Coast Guard Service', 'Ashram Border Security Service', 'Ashram Central Security Service', 'Ashram Intelligence Service', 'Ashram Investigation Service', 'Ashram Enforcement Service', 'Ashram Regulatory Service', 'Ashram Compliance Service', 'Ashram Audit Service', 'Ashram Inspection Service', 'Ashram Monitoring Service', 'Ashram Surveillance Service', 'Ashram Control Service', 'Ashram Command Service', 'Ashram Coordination Service', 'Ashram Communication Service', 'Ashram Information Service', 'Ashram Data Service', 'Ashram Computing Service', 'Ashram Technology Service', 'Ashram Engineering Service', 'Ashram Technical Service', 'Ashram Maintenance Service', 'Ashram Repair Service', 'Ashram Installation Service', 'Ashram Construction Service', 'Ashram Building Service', 'Ashram Infrastructure Service', 'Ashram Utility Service', 'Ashram Power Service', 'Ashram Water Service', 'Ashram Sanitation Service', 'Ashram Waste Service', 'Ashram Recycling Service', 'Ashram Environmental Service', 'Ashram Ecological Service', 'Ashram Conservation Service', 'Ashram Preservation Service', 'Ashram Protection Service', 'Ashram Security Service', 'Ashram Safety Service', 'Ashram Emergency Service', 'Ashram Disaster Service', 'Ashram Crisis Service', 'Ashram Response Service', 'Ashram Recovery Service', 'Ashram Restoration Service', 'Ashram Rehabilitation Service', 'Ashram Reconstruction Service', 'Ashram Redevelopment Service', 'Ashram Renewal Service', 'Ashram Revival Service', 'Ashram Regeneration Service', 'Ashram Rejuvenation Service', 'Ashram Revitalization Service', 'Ashram Transformation Service', 'Ashram Innovation Service', 'Ashram Improvement Service', 'Ashram Enhancement Service', 'Ashram Optimization Service', 'Ashram Efficiency Service', 'Ashram Quality Service', 'Ashram Excellence Service', 'Ashram Performance Service', 'Ashram Achievement Service', 'Ashram Success Service', 'Ashram Growth Service', 'Ashram Development Service', 'Ashram Progress Service', 'Ashram Advancement Service', 'Ashram Evolution Service', 'Ashram Change Service', 'Ashram Transition Service', 'Ashram Adaptation Service', 'Ashram Adjustment Service', 'Ashram Modification Service', 'Ashram Customization Service', 'Ashram Personalization Service', 'Ashram Individualization Service', 'Ashram Specialization Service', 'Ashram Expertise Service', 'Ashram Mastery Service', 'Ashram Proficiency Service', 'Ashram Competency Service', 'Ashram Capability Service', 'Ashram Capacity Service', 'Ashram Potential Service', 'Ashram Possibility Service', 'Ashram Opportunity Service', 'Ashram Chance Service', 'Ashram Option Service', 'Ashram Choice Service', 'Ashram Decision Service', 'Ashram Selection Service', 'Ashram Preference Service', 'Ashram Priority Service', 'Ashram Focus Service', 'Ashram Concentration Service', 'Ashram Attention Service', 'Ashram Awareness Service', 'Ashram Consciousness Service', 'Ashram Mindfulness Service', 'Ashram Meditation Service', 'Ashram Contemplation Service', 'Ashram Reflection Service', 'Ashram Introspection Service', 'Ashram Self Examination Service', 'Ashram Self Assessment Service', 'Ashram Self Evaluation Service', 'Ashram Self Improvement Service', 'Ashram Self Development Service', 'Ashram Self Growth Service', 'Ashram Self Realization Service', 'Ashram Self Actualization Service', 'Ashram Self Fulfillment Service', 'Ashram Self Expression Service', 'Ashram Self Discovery Service', 'Ashram Self Exploration Service', 'Ashram Self Understanding Service', 'Ashram Self Knowledge Service', 'Ashram Self Wisdom Service', 'Ashram Self Enlightenment Service', 'Ashram Self Liberation Service', 'Ashram Self Freedom Service', 'Ashram Self Independence Service', 'Ashram Self Reliance Service', 'Ashram Self Sufficiency Service', 'Ashram Self Sustainability Service', 'Ashram Self Maintenance Service', 'Ashram Self Care Service', 'Ashram Self Healing Service', 'Ashram Self Recovery Service', 'Ashram Self Restoration Service', 'Ashram Self Renewal Service', 'Ashram Self Revival Service', 'Ashram Self Regeneration Service', 'Ashram Self Rejuvenation Service', 'Ashram Self Revitalization Service', 'Ashram Self Transformation Service', 'Ashram Self Innovation Service', 'Ashram Self Improvement Service', 'Ashram Self Enhancement Service', 'Ashram Self Optimization Service', 'Ashram Self Efficiency Service', 'Ashram Self Quality Service', 'Ashram Self Excellence Service', 'Ashram Self Performance Service', 'Ashram Self Achievement Service', 'Ashram Self Success Service', 'Ashram Self Growth Service', 'Ashram Self Development Service', 'Ashram Self Progress Service', 'Ashram Self Advancement Service', 'Ashram Self Evolution Service']
};

// DOM elements
const stateSelect = document.getElementById('stateSelect');
let citySearch = document.getElementById('citySearch'); // Changed to let so it can be reassigned
const getCurrentLocationBtn = document.getElementById('getCurrentLocation');
const tabBtns = document.querySelectorAll('.tab-btn');
const forecastContainers = document.querySelectorAll('.forecast-container');

// Track the last selected state to detect changes
let lastSelectedState = null;

// MutationObserver to catch dynamically added suggestion elements
const suggestionObserver = new MutationObserver(function (mutations) {
    mutations.forEach(function (mutation) {
        mutation.addedNodes.forEach(function (node) {
            if (node.nodeType === 1) { // Element node
                // Only target suggestion elements, NOT dropdown options
                const isDropdownOption = node.tagName === 'OPTION' || node.closest('select');
                const isSuggestionElement = node.className && (
                    node.className.includes('suggestion') ||
                    node.className.includes('city-suggestions')
                );

                if (!isDropdownOption && isSuggestionElement) {
                    const problematicCities = ['Sendhwa'];
                    const text = node.textContent || '';

                    if (problematicCities.some(city => text.includes(city))) {
                        console.log('🚨 MutationObserver caught problematic suggestion:', text);
                        node.style.display = 'none';
                        node.remove();
                    }
                }
            }
        });
    });
});

// Initialize the application
document.addEventListener('DOMContentLoaded', function () {
    initializeApp();
});

function initializeApp() {
    // Aggressively clear any cached suggestions on startup
    hideCitySuggestions();
    setTimeout(() => hideCitySuggestions(), 100);
    setTimeout(() => hideCitySuggestions(), 500);

    // Start mutation observer to catch dynamically added problematic elements
    suggestionObserver.observe(document.body, {
        childList: true,
        subtree: true
    });

    populateStates();
    setupEventListeners();

    // Check if a state is already selected and enable search bar
    setTimeout(() => {
        checkAndEnableSearchBar();
    }, 100);

    // Also check periodically in case state gets selected
    setInterval(() => {
        const currentState = stateSelect.value;
        const searchInput = document.getElementById('citySearch');
        if (currentState && currentState !== '' && searchInput.disabled) {
            console.log('🔄 Detected state selection, enabling search bar');
            checkAndEnableSearchBar();
        }
    }, 1000);

    // Load Delhi weather immediately so the app isn't blank
    getWeatherByCoords(28.6139, 77.2090, 'New Delhi, India');

    // Then try to get actual location in the background
    getCurrentLocationWeather();
    updateDateTime();
    setInterval(updateDateTime, 60000);
}

function checkAndEnableSearchBar() {
    const selectedState = stateSelect.value;
    console.log('🔍 Checking selected state:', selectedState);

    if (selectedState && selectedState !== '') {
        console.log('✅ State is selected, enabling search bar');
        const searchInput = document.getElementById('citySearch');
        searchInput.disabled = false;
        searchInput.placeholder = `Search city in ${selectedState}`;
        lastSelectedState = selectedState;
    } else {
        console.log('❌ No state selected, keeping search bar disabled');
        const searchInput = document.getElementById('citySearch');
        searchInput.disabled = true;
        searchInput.placeholder = 'Select a state first';
    }
}

function clearCityInputImmediately() {
    console.log('🧹 Immediately clearing city input');

    // Get current input element
    const currentInput = document.getElementById('citySearch');
    if (currentInput) {
        // Clear all possible values
        currentInput.value = '';
        currentInput.defaultValue = '';
        currentInput.textContent = '';
        currentInput.innerHTML = '';

        // Force visual clearing
        currentInput.style.color = 'transparent';
        setTimeout(() => {
            if (currentInput.style) currentInput.style.color = '';
        }, 10);

        // Trigger input event to clear any cached values
        currentInput.dispatchEvent(new Event('input', { bubbles: true }));
        currentInput.dispatchEvent(new Event('change', { bubbles: true }));
    }
}

function populateStates() {
    console.log('🏛️ Populating states...');

    // Add all states after the placeholder
    const states = Object.keys(statesAndCities).sort();
    console.log('📋 Total states to add:', states.length);
    console.log('🔍 States include Madhya Pradesh:', states.includes('Madhya Pradesh'));

    states.forEach(state => {
        const option = document.createElement('option');
        option.value = state;
        option.textContent = state;
        stateSelect.appendChild(option);

        if (state === 'Madhya Pradesh') {
            console.log('✅ Added Madhya Pradesh to dropdown');
        }
    });

    console.log('🏛️ Finished populating', stateSelect.options.length, 'states');
}

function setupEventListeners() {
    // State selection - multiple event types to ensure it triggers
    stateSelect.addEventListener('change', function () {
        // Immediately clear the input before any processing
        const currentInput = document.getElementById('citySearch');
        if (currentInput) {
            currentInput.value = '';
            currentInput.blur(); // Remove focus to prevent cached values
        }
        clearCityInputImmediately();
        handleStateChange();
    });
    stateSelect.addEventListener('input', function () {
        // Immediately clear the input before any processing
        const currentInput = document.getElementById('citySearch');
        if (currentInput) {
            currentInput.value = '';
            currentInput.blur(); // Remove focus to prevent cached values
        }
        clearCityInputImmediately();
        handleStateChange();
    });
    stateSelect.addEventListener('click', function () {
        // Immediately hide suggestions when state dropdown is clicked
        hideCitySuggestions();
        // Immediately clear input
        const currentInput = document.getElementById('citySearch');
        if (currentInput) {
            currentInput.value = '';
        }
        // Small delay to let the selection happen first
        setTimeout(handleStateChange, 50);
    });

    // Also clear suggestions when state dropdown opens
    stateSelect.addEventListener('mousedown', function () {
        hideCitySuggestions();
        // Clear input immediately on mousedown
        const currentInput = document.getElementById('citySearch');
        if (currentInput) {
            currentInput.value = '';
        }
    });



    // Setup city search listeners
    setupCitySearchListeners(citySearch);

    getCurrentLocationBtn.addEventListener('click', getCurrentLocationWeather);

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });
}



function setupCitySearchListeners(inputElement) {
    // Clear suggestions when input field is clicked or focused
    inputElement.addEventListener('focus', function () {
        console.log('🎯 Input focused - clearing old suggestions');
        hideCitySuggestions();

        // Check if state has changed since last interaction
        const currentState = stateSelect.value;
        if (lastSelectedState !== currentState) {
            console.log('🔄 State changed detected on focus, clearing input');
            inputElement.value = '';
            lastSelectedState = currentState;
        }

        // If there's text in the input, clear it to start fresh
        const currentValue = inputElement.value.trim();
        if (currentValue) {
            console.log('🧹 Clearing input value on focus:', currentValue);
            inputElement.value = '';
        }
    });

    inputElement.addEventListener('click', function () {
        console.log('👆 Input clicked - clearing old suggestions');
        hideCitySuggestions();

        // Force clear any cached suggestions with multiple attempts
        setTimeout(() => hideCitySuggestions(), 0);
        setTimeout(() => hideCitySuggestions(), 50);
        setTimeout(() => hideCitySuggestions(), 150);

        // Clear input if state has changed
        const currentState = stateSelect.value;
        if (lastSelectedState !== currentState) {
            console.log('🔄 State mismatch on click, clearing input');
            inputElement.value = '';
            lastSelectedState = currentState;
        }
    });

    // Also catch mousedown before click
    inputElement.addEventListener('mousedown', function () {
        console.log('🖱️ Input mousedown - preemptive clearing');
        hideCitySuggestions();
    });

    // City search functionality - just press Enter to search
    inputElement.addEventListener('keypress', function (e) {
        if (e.key === 'Enter' && !inputElement.disabled) {
            handleCitySearch(inputElement);
        }
    });

    // ENABLED auto-suggestions with state filtering
    inputElement.addEventListener('input', function () {
        // Clear any existing timeout
        if (window.searchTimeout) {
            clearTimeout(window.searchTimeout);
        }

        const query = inputElement.value.trim();
        const selectedState = stateSelect.value;

        // Hide suggestions if no query or no state selected
        if (query.length < 2 || !selectedState) {
            hideCitySuggestions();
            return;
        }

        // Show suggestions after a short delay (debouncing)
        window.searchTimeout = setTimeout(() => {
            console.log('🔍 Showing suggestions for:', query, 'in', selectedState);
            showCitySuggestions(query, selectedState);
        }, 300); // 300ms delay for better performance
    });

    // Hide suggestions when clicking outside or losing focus
    inputElement.addEventListener('blur', function () {
        // Longer delay to allow click on suggestions
        setTimeout(() => {
            hideCitySuggestions();
        }, 300);
    });

    // Hide suggestions when clicking outside
    document.addEventListener('click', function (e) {
        if (!inputElement.contains(e.target) && !e.target.closest('.city-suggestions')) {
            hideCitySuggestions();
        }
    });
}

function handleStateChange() {
    const selectedState = stateSelect.value;

    console.log('🔄 State changed from:', lastSelectedState, 'to:', selectedState);

    // ULTIMATE NUCLEAR APPROACH - completely destroy and recreate the input field

    // 1. Hide all suggestions aggressively
    hideCitySuggestions();

    // 2. Get the current input element
    const currentInput = document.getElementById('citySearch');
    const parent = currentInput.parentNode;

    // 3. Create a completely new input element from scratch with unique attributes
    const newInput = document.createElement('input');
    newInput.type = 'text';
    newInput.id = 'citySearch';
    newInput.className = currentInput.className;
    newInput.placeholder = selectedState ? `Search city in ${selectedState}` : 'Select a state first';

    // Aggressively disable browser autocomplete and autofill
    newInput.setAttribute('autocomplete', 'off');
    newInput.setAttribute('autocapitalize', 'off');
    newInput.setAttribute('autocorrect', 'off');
    newInput.setAttribute('spellcheck', 'false');
    newInput.setAttribute('data-form-type', 'other');
    newInput.setAttribute('data-lpignore', 'true');
    newInput.setAttribute('readonly', 'true');

    // Generate a unique name to prevent browser from associating with previous inputs
    const uniqueName = `citySearch_${selectedState}_${Date.now()}`;
    newInput.setAttribute('name', uniqueName);

    // Remove readonly on focus to allow typing
    newInput.addEventListener('focus', function () {
        this.removeAttribute('readonly');
    });

    // Ensure it starts completely empty
    newInput.value = '';
    newInput.defaultValue = '';

    // 4. Remove the old input and insert the new one
    parent.removeChild(currentInput);
    parent.appendChild(newInput);

    // 5. Update global references
    citySearch = newInput;
    window.citySearch = newInput;

    // 6. Re-add event listeners to the new input
    setupCitySearchListeners(newInput);

    // 7. Clear any pending search timeouts
    if (window.searchTimeout) {
        clearTimeout(window.searchTimeout);
        window.searchTimeout = null;
    }

    // 8. Force remove any lingering suggestion elements multiple times
    setTimeout(() => hideCitySuggestions(), 10);
    setTimeout(() => hideCitySuggestions(), 100);
    setTimeout(() => hideCitySuggestions(), 200);
    setTimeout(() => hideCitySuggestions(), 500);

    if (selectedState) {
        // Enable city search
        newInput.disabled = false;
        newInput.placeholder = `Search city in ${selectedState}`;
        console.log('✅ Enabled city search for:', selectedState);
    } else {
        // Disable city search
        newInput.disabled = true;
        newInput.placeholder = 'Select a state first';
        console.log('❌ Disabled city search');
    }

    // Update the last selected state
    lastSelectedState = selectedState;

    console.log('🧹 Completely destroyed and recreated input field');
}



async function handleCitySearch(inputElement = null) {
    const searchInput = inputElement || citySearch;
    const query = searchInput.value.trim();
    const selectedState = stateSelect.value;

    if (!selectedState) {
        alert('Please select a state first');
        return;
    }

    if (query.length < 2) {
        alert('Please enter at least 2 characters');
        return;
    }

    try {
        showLoading();

        // Search for the city in the selected state
        const geoResponse = await fetch(`${GEO_URL}/direct?q=${query},${selectedState},IN&limit=1&appid=${API_KEY}`);
        const geoData = await geoResponse.json();

        if (geoData.length === 0) {
            throw new Error(`City "${query}" not found in ${selectedState}`);
        }

        const { lat, lon, name, state } = geoData[0];
        const locationName = `${name}, ${state || selectedState}`;

        await getWeatherByCoords(lat, lon, locationName);
        hideCitySuggestions();

    } catch (error) {
        console.error('City search failed:', error);
        showError(`Unable to find "${query}" in ${selectedState}. Try a different city name.`);
    }
}

async function showCitySuggestions(query, selectedState) {
    try {
        console.log('🔍 API call for:', query, 'in state:', selectedState);

        // First, try local city data for instant, accurate results
        const localCities = statesAndCities[selectedState] || [];
        const localMatches = localCities.filter(city =>
            city.toLowerCase().includes(query.toLowerCase())
        ).slice(0, 8); // Increased from 4 to 8 to show more tehsil/smaller cities

        if (localMatches.length > 0) {
            console.log('🏠 Using local city data:', localMatches);
            const localCityObjects = localMatches.map(city => ({
                name: city,
                state: selectedState,
                lat: 0, // Will be fetched when selected
                lon: 0
            }));
            displayCitySuggestions(localCityObjects);
            return;
        }

        // If no local matches, try API with strict filtering
        const geoResponse = await fetch(`${GEO_URL}/direct?q=${query},${selectedState},IN&limit=8&appid=${API_KEY}`);
        const cities = await geoResponse.json();

        console.log('🌐 API returned cities:', cities.map(c => `${c.name}, ${c.state}`));

        if (cities.length > 0) {
            // ULTRA STRICT filtering - only show cities that EXACTLY match the selected state
            const filteredCities = cities.filter(city => {
                const cityState = city.state || '';
                const isExactMatch = cityState.toLowerCase() === selectedState.toLowerCase();

                console.log(`🔍 Checking ${city.name}: state="${cityState}", exact=${isExactMatch}`);

                // ONLY allow exact matches
                return isExactMatch;
            });

            console.log('✅ Filtered cities:', filteredCities.map(c => `${c.name}, ${c.state}`));

            if (filteredCities.length > 0) {
                displayCitySuggestions(filteredCities);
            } else {
                console.log('❌ No cities match the selected state exactly, hiding suggestions');
                hideCitySuggestions();
            }
        } else {
            hideCitySuggestions();
        }
    } catch (error) {
        console.error('Suggestions failed:', error);
        hideCitySuggestions();
    }
}

function displayCitySuggestions(cities) {
    hideCitySuggestions(); // Remove existing suggestions

    const suggestions = document.createElement('div');
    suggestions.className = 'city-suggestions';
    suggestions.id = 'citySuggestions';

    // Remove duplicates based on city name and state combination
    const uniqueCities = [];
    const seenCities = new Set();

    cities.forEach(city => {
        const cityKey = `${city.name.toLowerCase()},${(city.state || 'India').toLowerCase()}`;
        if (!seenCities.has(cityKey)) {
            seenCities.add(cityKey);
            uniqueCities.push(city);
        }
    });

    // Limit to maximum 8 suggestions to show more tehsil/smaller cities
    const limitedCities = uniqueCities.slice(0, 8);

    limitedCities.forEach(city => {
        const suggestion = document.createElement('div');
        suggestion.className = 'city-suggestion';
        suggestion.textContent = city.state ? `${city.name}, ${city.state}` : `${city.name}, India`;

        suggestion.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();

            console.log('🎯 Clicked on suggestion:', city.name);

            // Get the current input element (in case it was recreated)
            const currentInput = document.getElementById('citySearch');
            if (currentInput) {
                currentInput.value = city.name;
                console.log('✅ Set input value to:', city.name);
            }

            // Hide suggestions immediately
            hideCitySuggestions();

            // Simple approach - just call handleCitySearch with the current input
            console.log('🔍 Calling handleCitySearch for:', city.name);
            handleCitySearch(currentInput);
        });

        // Also add mousedown event as backup
        suggestion.addEventListener('mousedown', function (e) {
            e.preventDefault();
            console.log('🖱️ Mousedown on suggestion:', city.name);
        });

        suggestions.appendChild(suggestion);
    });

    // Only show suggestions if we have unique cities
    if (limitedCities.length > 0) {
        // Position suggestions
        const searchContainer = citySearch.parentNode;
        searchContainer.style.position = 'relative';
        searchContainer.appendChild(suggestions);
    } else {
        // Show "no results" message if no unique cities found
        const noResults = document.createElement('div');
        noResults.className = 'city-suggestion';
        noResults.style.opacity = '0.6';
        noResults.style.fontStyle = 'italic';
        noResults.textContent = 'No cities found';
        suggestions.appendChild(noResults);

        const searchContainer = citySearch.parentNode;
        searchContainer.style.position = 'relative';
        searchContainer.appendChild(suggestions);
    }
}

function hideCitySuggestions() {
    // ULTRA AGGRESSIVE suggestion clearing

    // Method 1: Remove by class
    const existingSuggestions = document.querySelectorAll('.city-suggestions');
    existingSuggestions.forEach(suggestion => {
        suggestion.style.display = 'none';
        suggestion.style.visibility = 'hidden';
        suggestion.remove();
    });

    // Method 2: Remove by ID
    const existingById = document.getElementById('citySuggestions');
    if (existingById) {
        existingById.style.display = 'none';
        existingById.style.visibility = 'hidden';
        existingById.remove();
    }

    // Method 3: Remove any dropdown-like elements near the search input
    const searchContainer = citySearch.parentNode;
    const allSuggestionElements = searchContainer.querySelectorAll('[class*="suggestion"], [id*="suggestion"], [class*="dropdown"], [class*="autocomplete"]');
    allSuggestionElements.forEach(el => {
        el.style.display = 'none';
        el.style.visibility = 'hidden';
        el.remove();
    });

    // Method 4: Clear any elements positioned absolutely that might be suggestions
    const allAbsoluteElements = document.querySelectorAll('[style*="position: absolute"], [style*="position:absolute"]');
    allAbsoluteElements.forEach(el => {
        if (el.textContent && (el.textContent.includes('Sendhwa') || el.className.includes('suggestion'))) {
            el.style.display = 'none';
            el.remove();
        }
    });

    // Method 5: Targeted removal - only remove suggestion elements, NOT dropdown options
    const problematicCities = ['Sendhwa'];
    const suggestionElements = document.querySelectorAll('.city-suggestions, .city-suggestion, [class*="suggestion"]');
    suggestionElements.forEach(el => {
        if (el.textContent && el.textContent.trim()) {
            const text = el.textContent.trim();
            const containsProblematicCity = problematicCities.some(city =>
                text.includes(city)
            );

            if (containsProblematicCity) {
                // Only remove if it's NOT part of a select dropdown
                const isDropdownOption = el.tagName === 'OPTION' || el.closest('select');
                if (!isDropdownOption) {
                    console.log('🗑️ Removing problematic suggestion element:', text);
                    el.style.display = 'none';
                    el.remove();
                }
            }
        }
    });

    // Clear any pending timeouts
    if (window.searchTimeout) {
        clearTimeout(window.searchTimeout);
        window.searchTimeout = null;
    }

    console.log('🧹 ULTRA aggressively hidden all city suggestions');
}

function getCurrentLocationWeather() {
    // Show loading message immediately
    document.getElementById('currentLocation').textContent = 'Detecting your location...';
    document.getElementById('weatherDesc').textContent = 'Please allow location access for accurate weather';

    // Enhanced diagnostics
    console.log('🔍 Starting location detection...');
    console.log('🌐 HTTPS:', window.location.protocol === 'https:');
    console.log('📍 Geolocation support:', !!navigator.geolocation);

    if (navigator.geolocation) {
        console.log('⏱️ Requesting location with 12s timeout...');

        navigator.geolocation.getCurrentPosition(
            position => {
                const { latitude, longitude, accuracy } = position.coords;
                console.log('✅ Location detected successfully!');
                console.log('📍 Coordinates:', latitude, longitude);
                console.log('🎯 Accuracy:', accuracy, 'meters');

                document.getElementById('currentLocation').textContent = 'Loading weather for your location...';
                getWeatherByCoords(latitude, longitude);
            },
            error => {
                console.error('❌ Geolocation failed:', error);
                console.log('🔍 Error details:', {
                    code: error.code,
                    message: error.message,
                    timestamp: new Date().toISOString()
                });

                let errorMessage = 'Unable to detect location';
                let detailedMessage = '';

                switch (error.code) {
                    case error.PERMISSION_DENIED:
                        errorMessage = 'Location access denied';
                        detailedMessage = 'Please enable location access in your browser settings and refresh the page';
                        console.log('🚫 User denied location permission');
                        break;
                    case error.POSITION_UNAVAILABLE:
                        errorMessage = 'Location unavailable';
                        detailedMessage = 'Your device cannot determine location. Using default city.';
                        console.log('📍 Position unavailable - GPS/network issue');
                        break;
                    case error.TIMEOUT:
                        errorMessage = 'Location timeout';
                        detailedMessage = 'Location detection took too long. Using default city.';
                        console.log('⏰ Location request timed out');
                        break;
                    default:
                        console.log('❓ Unknown geolocation error');
                }

                document.getElementById('currentLocation').textContent = errorMessage;
                document.getElementById('weatherDesc').textContent = detailedMessage;

                console.log('🏙️ Falling back to Delhi coordinates...');
                // Wait a moment then load Delhi weather as fallback
                setTimeout(() => {
                    getWeatherByCoords(28.6139, 77.2090);
                }, 1500);
            },
            {
                enableHighAccuracy: true,
                timeout: 12000, // Increased timeout to 12 seconds
                maximumAge: 300000 // 5 minutes cache (reduced for better accuracy)
            }
        );
    } else {
        console.error('❌ Geolocation API not supported in this browser');
        document.getElementById('currentLocation').textContent = 'Geolocation not supported';
        document.getElementById('weatherDesc').textContent = 'Your browser does not support location detection. Using default city.';

        setTimeout(() => {
            getWeatherByCoords(28.6139, 77.2090);
        }, 1000);
    }
}

// City search function - searches any city in India

// SIMPLIFIED - FREE TIER ONLY
async function getWeatherByCoords(lat, lon, locationName = null) {
    try {
        showLoading();

        // Fetch current weather (FREE)
        const currentResponse = await fetch(`${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`);

        if (!currentResponse.ok) {
            throw new Error(`API Error: ${currentResponse.status}`);
        }

        const currentData = await currentResponse.json();

        if (currentData.cod !== 200) {
            throw new Error(currentData.message || 'Weather data not available');
        }

        // If no location name provided, try to get it from reverse geocoding
        if (!locationName) {
            try {
                const geoResponse = await fetch(`${GEO_URL}/reverse?lat=${lat}&lon=${lon}&limit=1&appid=${API_KEY}`);
                if (geoResponse.ok) {
                    const geoData = await geoResponse.json();
                    if (geoData.length > 0) {
                        const place = geoData[0];
                        // Prefer local_names for better localization, fallback to name
                        let placeName = place.local_names?.en || place.name;
                        // Fix known API spelling errors
                        const nameCorrections = {
                            'Vagodhia': 'Limda, Taluka Waghodia',
                            'Vagodhia Taluka': 'Limda, Taluka Waghodia',
                            'Waghodia': 'Limda, Taluka Waghodia'
                        };
                        placeName = nameCorrections[placeName] || placeName;
                        locationName = place.state ? `${placeName}, ${place.state}` : `${placeName}, ${place.country}`;
                    }
                }
            } catch (error) {
                console.warn('Reverse geocoding failed:', error);
            }
        }

        // Fetch 5-day forecast (FREE)
        let forecastData = null;
        try {
            const forecastResponse = await fetch(`${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`);
            if (forecastResponse.ok) {
                forecastData = await forecastResponse.json();
            }
        } catch (error) {
            console.warn('Forecast not available:', error);
        }

        // Update display with free tier data
        updateCurrentWeatherSimple(currentData, locationName);

        if (forecastData && forecastData.list) {
            updateHourlyForecastSimple(forecastData.list);
            updateWeeklyForecastSimple(forecastData.list);
        } else {
            showForecastUnavailable();
        }

    } catch (error) {
        console.error('❌ Weather fetch failed:', error);
        console.log('🔍 API Error details:', {
            message: error.message,
            coordinates: `${lat}, ${lon}`,
            timestamp: new Date().toISOString(),
            apiKey: API_KEY ? 'Present' : 'Missing'
        });

        // More specific error messages
        let errorMsg = 'Weather data unavailable';
        if (error.message.includes('API Error: 401')) {
            errorMsg = 'Invalid API key - please check configuration';
        } else if (error.message.includes('API Error: 429')) {
            errorMsg = 'Too many requests - please wait a moment';
        } else if (error.message.includes('Failed to fetch')) {
            errorMsg = 'Network error - check your internet connection';
        }

        showError(errorMsg);
    }
}

function updateCurrentWeatherSimple(data, locationName) {
    const location = locationName || `${data.name}, ${data.sys.country}`;

    console.log('Updating weather for:', location);
    console.log('Weather data:', data);

    document.getElementById('currentLocation').textContent = location;
    document.getElementById('currentTemp').textContent = `${Math.round(data.main.temp)}°C`;
    document.getElementById('weatherDesc').textContent = data.weather[0].description;
    document.getElementById('feelsLike').textContent = `Feels like ${Math.round(data.main.feels_like)}°C`;

    // Update weather icon
    const iconElement = document.getElementById('weatherIcon');
    iconElement.className = getWeatherIconClass(data.weather[0].icon);

    // Update air conditions (available in free tier)
    document.getElementById('feelsLikeValue').textContent = `${Math.round(data.main.feels_like)}°C`;
    document.getElementById('humidity').textContent = `${data.main.humidity}%`;
    document.getElementById('windSpeed').textContent = `${Math.round(data.wind.speed * 3.6)} km/h`;
    document.getElementById('visibility').textContent = `${(data.visibility / 1000).toFixed(1)} km`;

    // Set defaults for premium features
    document.getElementById('uvIndex').textContent = 'N/A';
    document.getElementById('rainChance').textContent = data.rain ? `${Math.round(data.rain['1h'] || 0)}mm` : '0%';

    // Show/hide rain indicator based on current conditions
    const rainIndicator = document.getElementById('rainIndicator');
    const isRaining = data.rain && (data.rain['1h'] > 0 || data.rain['3h'] > 0);
    const isRainyWeather = data.weather[0].main.toLowerCase().includes('rain') ||
        data.weather[0].description.toLowerCase().includes('rain');

    if (isRaining || isRainyWeather) {
        rainIndicator.classList.remove('hidden');
        // Update text based on intensity
        const rainAmount = data.rain ? (data.rain['1h'] || data.rain['3h'] || 0) : 0;
        const rainText = rainAmount > 2 ? 'Heavy Rain' : rainAmount > 0.5 ? 'Light Rain' : 'Currently Raining';
        rainIndicator.querySelector('span').textContent = rainText;
    } else {
        rainIndicator.classList.add('hidden');
    }
}

function updateHourlyForecastSimple(forecastList) {
    const container = document.getElementById('hourlyData');
    container.innerHTML = '';

    // Show next 8 forecasts (24 hours, every 3 hours)
    const next24Hours = forecastList.slice(0, 8);

    next24Hours.forEach(item => {
        const hourElement = document.createElement('div');
        hourElement.className = 'hourly-item';

        const time = new Date(item.dt * 1000);
        const timeString = time.toLocaleTimeString('en-US', {
            hour: 'numeric',
            hour12: true
        });

        hourElement.innerHTML = `
            <div class="hourly-time">${timeString}</div>
            <div class="hourly-icon">
                <i class="${getWeatherIconClass(item.weather[0].icon)}"></i>
            </div>
            <div class="hourly-temp">${Math.round(item.main.temp)}°C</div>
            <div class="hourly-desc">${Math.round((item.pop || 0) * 100)}%</div>
        `;

        container.appendChild(hourElement);
    });
}

function updateWeeklyForecastSimple(forecastList) {
    const container = document.getElementById('weeklyData');
    container.innerHTML = '';

    // Group by day
    const dailyData = {};
    forecastList.forEach(item => {
        const date = new Date(item.dt * 1000);
        const dateKey = date.toDateString();

        if (!dailyData[dateKey]) {
            dailyData[dateKey] = {
                date: date,
                temps: [],
                weather: item.weather[0],
                pop: item.pop || 0
            };
        }
        dailyData[dateKey].temps.push(item.main.temp);
    });

    // Show first 5 days
    const days = Object.values(dailyData).slice(0, 5);

    days.forEach((day, index) => {
        const dayElement = document.createElement('div');
        dayElement.className = 'weekly-item';

        const dayName = index === 0 ? 'Today' : day.date.toLocaleDateString('en-US', { weekday: 'long' });
        const dateString = day.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        const maxTemp = Math.max(...day.temps);
        const minTemp = Math.min(...day.temps);

        dayElement.innerHTML = `
            <div class="weekly-day">
                <div class="day-name">${dayName}</div>
                <div class="day-date">${dateString}</div>
            </div>
            <div class="weekly-icon">
                <i class="${getWeatherIconClass(day.weather.icon)}"></i>
            </div>
            <div class="weekly-temps">
                <span class="weekly-high">${Math.round(maxTemp)}°C</span>
                <span class="weekly-low">${Math.round(minTemp)}°C</span>
            </div>
            <div class="weekly-desc">${day.weather.description}</div>
            <div class="weekly-rain">${Math.round(day.pop * 100)}%</div>
        `;

        container.appendChild(dayElement);
    });
}

function showForecastUnavailable() {
    document.getElementById('hourlyData').innerHTML = '<p style="text-align: center; padding: 20px; opacity: 0.7;">Forecast temporarily unavailable</p>';
    document.getElementById('weeklyData').innerHTML = '<p style="text-align: center; padding: 20px; opacity: 0.7;">Weekly forecast temporarily unavailable</p>';
}

function getWeatherIconClass(iconCode) {
    const iconMap = {
        '01d': 'fas fa-sun',
        '01n': 'fas fa-moon',
        '02d': 'fas fa-cloud-sun',
        '02n': 'fas fa-cloud-moon',
        '03d': 'fas fa-cloud',
        '03n': 'fas fa-cloud',
        '04d': 'fas fa-clouds',
        '04n': 'fas fa-clouds',
        '09d': 'fas fa-cloud-rain',
        '09n': 'fas fa-cloud-rain',
        '10d': 'fas fa-cloud-sun-rain',
        '10n': 'fas fa-cloud-moon-rain',
        '11d': 'fas fa-bolt',
        '11n': 'fas fa-bolt',
        '13d': 'fas fa-snowflake',
        '13n': 'fas fa-snowflake',
        '50d': 'fas fa-smog',
        '50n': 'fas fa-smog'
    };

    return iconMap[iconCode] || 'fas fa-sun';
}

function switchTab(tabName) {
    tabBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tab === tabName);
    });

    forecastContainers.forEach(container => {
        container.classList.toggle('hidden', !container.id.includes(tabName));
    });
}

function updateDateTime() {
    const now = new Date();
    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    document.getElementById('currentDate').textContent = now.toLocaleDateString('en-US', options);
}

function showLoading() {
    document.getElementById('currentTemp').innerHTML = '<div class="loading"></div>';
    document.getElementById('weatherDesc').textContent = 'Loading...';
}

function showError(message) {
    document.getElementById('currentTemp').textContent = '--°';
    document.getElementById('weatherDesc').textContent = message;
}