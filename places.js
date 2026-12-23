'use strict';

// Cities, their airports and time zones, for the popup's search. Largest city first.
//
// Cities: every national, state and province capital, plus cities with a large
// airport that has scheduled flights. A few countries' small municipalities are left out.
// City data from GeoNames (geonames.org), CC BY 4.0. Airports from OurAirports, public domain.
//
// city | state or province | its code | country | time zone | other names | airports (code:name)
const PLACES = `
Shanghai|Shanghai||China|Asia/Shanghai||PVG:Shanghai Pudong,SHA:Shanghai Hongqiao
Beijing|Beijing||China|Asia/Shanghai|Peking|PEK:Beijing Capital,PKX:Beijing Daxing
Shenzhen|Guangdong||China|Asia/Shanghai||SZX:Shenzhen Bao'an
Guangzhou|Guangdong||China|Asia/Shanghai|Canton|CAN:Guangzhou Baiyun
Kinshasa|Kinshasa||DR Congo|Africa/Kinshasa||FIH:Ndjili
Istanbul|Istanbul||Turkey|Europe/Istanbul||IST:İstanbul,SAW:Istanbul Sabiha Gökçen
Lagos|Lagos||Nigeria|Africa/Lagos||LOS:Murtala Muhammed
Ho Chi Minh City|||Vietnam|Asia/Ho_Chi_Minh|Saigon|SGN:Tan Son Nhat
Chengdu|Sichuan||China|Asia/Shanghai||CTU:Chengdu Shuangliu,TFU:Chengdu Tianfu
Lahore|Punjab||Pakistan|Asia/Karachi||LHE:Allama Iqbal
Mumbai|Maharashtra|MH|India|Asia/Kolkata|Bombay|BOM:Chhatrapati Shivaji Maharaj
São Paulo|São Paulo|SP|Brazil|America/Sao_Paulo||CGH:Congonhas–Deputado Freitas Nobre,GRU:São Paulo Guarulhos–Governor André Franco Montoro
Mexico City|Mexico City||Mexico|America/Mexico_City||MEX:Mexico City Benito Juárez,NLU:Felipe Ángeles
Karachi|Sindh||Pakistan|Asia/Karachi||KHI:Jinnah
Tianjin|Tianjin||China|Asia/Shanghai||TSN:Tianjin Binhai
Wuhan|Hubei||China|Asia/Shanghai||WUH:Wuhan Tianhe
Moscow|Moscow||Russia|Europe/Moscow|Moskva|DME:Domodedovo,SVO:Sheremetyevo,VKO:Vnukovo,ZIA:Zhukovsky
Dhaka|Dhaka||Bangladesh|Asia/Dhaka||DAC:Hazrat Shahjalal
Seoul|Seoul||South Korea|Asia/Seoul||GMP:Seoul Gimpo,ICN:Incheon
Tokyo|Tokyo||Japan|Asia/Tokyo||HND:Tokyo Haneda,NRT:Narita
Cairo|Cairo||Egypt|Africa/Cairo||CAI:Cairo,SPX:Sphinx
Xi'an|Shaanxi||China|Asia/Shanghai||XIY:Xi'an Xianyang
Johannesburg|Gauteng||South Africa|Africa/Johannesburg||HLA:Lanseria,JNB:O.R. Tambo
Nanjing|Jiangsu||China|Asia/Shanghai||NKG:Nanjing Lukou
Hangzhou|Zhejiang||China|Asia/Shanghai||HGH:Hangzhou Xiaoshan
London|England||UK|Europe/London||LGW:London Gatwick,LHR:London Heathrow,LTN:London Luton,STN:London Stansted
New York|New York|NY|US|America/New_York|NYC,Manhattan|JFK:John F. Kennedy,LGA:LaGuardia
Jakarta|Jakarta||Indonesia|Asia/Jakarta||CGK:Soekarno-Hatta,HLP:Halim Perdanakusuma
Bengaluru|Karnataka|KA|India|Asia/Kolkata|Bangalore|BLR:Kempegowda Bengaluru
Hanoi|||Vietnam|Asia/Bangkok||HAN:Noi Bai
Taipei|Taiwan||Taiwan|Asia/Taipei||TPE:Taiwan Taoyuan,TSA:Taipei Songshan
Lima|Lima||Peru|America/Lima||LIM:Jorge Chávez
Bogotá|Bogota D.C.||Colombia|America/Bogota||BOG:El Dorado
Chongqing|Chongqing||China|Asia/Shanghai||CKG:Chongqing Jiangbei
Hong Kong|||Hong Kong|Asia/Hong_Kong||HKG:Hong Kong
Baghdad|Baghdad||Iraq|Asia/Baghdad||BGW:Baghdad New Al Muthana Air Base
Qingdao|Shandong||China|Asia/Shanghai||TAO:Qingdao Jiaodong
Tehran|Tehran||Iran|Asia/Tehran||IKA:Imam Khomeini,THR:Mehrabad
Shenyang|Liaoning||China|Asia/Shanghai||SHE:Shenyang Taoxian
Hyderabad|Telangana|TS|India|Asia/Kolkata||HYD:Rajiv Gandhi
Rio de Janeiro|Rio de Janeiro|RJ|Brazil|America/Sao_Paulo||GIG:Rio de Janeiro Galeão – Tom Jobim,SDU:Santos Dumont
Ahmedabad|Gujarat|GJ|India|Asia/Kolkata||AMD:Sardar Vallabh Patel
Abidjan|Abidjan||Ivory Coast|Africa/Abidjan||ABJ:Félix-Houphouët-Boigny
Sydney|New South Wales|NSW|Australia|Australia/Sydney||SYD:Sydney Kingsford Smith,WSI:Western Sydney (Nancy-Bird Walton)
Singapore|||Singapore|Asia/Singapore||SIN:Singapore Changi
Melbourne|Victoria|VIC|Australia|Australia/Melbourne||AVV:Melbourne Avalon,MEL:Melbourne
Dar es Salaam|Dar es Salaam||Tanzania|Africa/Dar_es_Salaam||DAR:Julius Nyerere
Saint Petersburg|St.-Petersburg||Russia|Europe/Moscow||LED:Pulkovo
Alexandria|Alexandria||Egypt|Africa/Cairo||HBE:Alexandria
Harbin|Heilongjiang||China|Asia/Shanghai||HRB:Harbin Taiping
Bangkok|Bangkok||Thailand|Asia/Bangkok||BKK:Suvarnabhumi,DMK:Don Mueang
Hefei|Anhui||China|Asia/Shanghai||HFE:Hefei Xinqiao
Dalian|Liaoning||China|Asia/Shanghai||DLC:Dalian Zhoushuizi
Kano|Kano||Nigeria|Africa/Lagos||KAN:Mallam Aminu Kano
Santiago|Santiago Metropolitan||Chile|America/Santiago||SCL:Comodoro Arturo Merino Benítez
Cape Town|Western Cape||South Africa|Africa/Johannesburg||CPT:Cape Town
Peshawar|Khyber Pakhtunkhwa||Pakistan|Asia/Karachi||PEW:Bacha Khan
Changchun|Jilin||China|Asia/Shanghai||CGQ:Changchun Longjia
Jeddah|Mecca Region||Saudi Arabia|Asia/Riyadh||JED:King Abdulaziz
Chennai|Tamil Nadu|TN|India|Asia/Kolkata|Madras|MAA:Chennai
Kolkata|West Bengal|WB|India|Asia/Kolkata|Calcutta|CCU:Netaji Subhash Chandra Bose
Xiamen|Fujian||China|Asia/Shanghai||XMN:Xiamen Gaoqi
Surat|Gujarat|GJ|India|Asia/Kolkata||STV:Surat
Yangon|Rangoon||Myanmar|Asia/Yangon|Rangoon|RGN:Yangon
Kabul|Kabul||Afghanistan|Asia/Kabul||KBL:Kabul
Nairobi|Nairobi Area||Kenya|Africa/Nairobi||NBO:Jomo Kenyatta
Wuxi|Jiangsu||China|Asia/Shanghai||WUX:Sunan Shuofang
Giza|Giza||Egypt|Africa/Cairo
Jinan|Shandong||China|Asia/Shanghai||TNA:Jinan Yaoqiang
Taiyuan|Shanxi||China|Asia/Shanghai||TYN:Taiyuan Wusu
Zhengzhou|Henan||China|Asia/Shanghai||CGO:Zhengzhou Xinzheng
Bamako|Bamako||Mali|Africa/Bamako||BKO:Modibo Keita
Riyadh|Riyadh Region||Saudi Arabia|Asia/Riyadh||RUH:King Khalid
Shijiazhuang|Hebei||China|Asia/Shanghai||SJW:Shijiazhuang Zhengding
Chattogram|Chittagong||Bangladesh|Asia/Dhaka|Chittagong|CGP:Shah Amanat
Addis Ababa|Addis Ababa||Ethiopia|Africa/Addis_Ababa||ADD:Addis Ababa Bole
Kunming|Yunnan||China|Asia/Shanghai||KMG:Kunming Changshui
Nanning|Guangxi||China|Asia/Shanghai||NNG:Nanning Wuxu
Los Angeles|California|CA|US|America/Los_Angeles|LA|LAX:Los Angeles
Faisalabad|Punjab||Pakistan|Asia/Karachi||LYP:Faisalabad
Dubai|Dubai||UAE|Asia/Dubai||DWC:Al Maktoum,DXB:Dubai
Yokohama|Kanagawa||Japan|Asia/Tokyo
Fuzhou|Fujian||China|Asia/Shanghai||FOC:Fuzhou Changle
Ningbo|Zhejiang||China|Asia/Shanghai||NGB:Ningbo Lishe
Casablanca|Casablanca-Settat||Morocco|Africa/Casablanca||CMN:Mohammed V
Ibadan|Oyo||Nigeria|Africa/Lagos
Ankara|Ankara||Turkey|Europe/Istanbul||ESB:Esenboğa
Berlin|Berlin||Germany|Europe/Berlin||BER:Berlin Brandenburg
Durban|KwaZulu-Natal||South Africa|Africa/Johannesburg||DUR:King Shaka
Busan|Busan||South Korea|Asia/Seoul||PUS:Gimhae
Madrid|Madrid||Spain|Europe/Madrid||MAD:Adolfo Suárez Madrid–Barajas
Pyongyang|Pyongyang||North Korea|Asia/Pyongyang||FNJ:Pyongyang Sunan
Pune|Maharashtra|MH|India|Asia/Kolkata||PNQ:Pune
Bursa|Bursa||Turkey|Europe/Istanbul
Changsha|Hunan||China|Asia/Shanghai||CSX:Changsha Huanghua
Jaipur|Rajasthan|RJ|India|Asia/Kolkata||JAI:Jaipur
Guiyang|Guizhou||China|Asia/Shanghai||KWE:Guiyang Longdongbao
Ürümqi|Xinjiang||China|Asia/Urumqi||URC:Ürümqi Tianshan
Surabaya|East Java||Indonesia|Asia/Jakarta||SUB:Juanda
Incheon|Incheon||South Korea|Asia/Seoul
Lanzhou|Gansu||China|Asia/Shanghai||LHW:Lanzhou Zhongchuan
Caracas|Distrito Federal||Venezuela|America/Caracas||CCS:Maiquetía Simón Bolívar
Kyiv|Kyiv City||Ukraine|Europe/Kiev|Kiev
İzmir|İzmir||Turkey|Europe/Istanbul||ADB:Adnan Menderes
Buenos Aires|Buenos Aires F.D.||Argentina|America/Argentina/Buenos_Aires||AEP:Aeroparque Jorge Newbery,EZE:Ezeiza - Ministro Pistarini
Haikou|Hainan||China|Asia/Shanghai||HAK:Haikou Meilan
Taichung|Taiwan||Taiwan|Asia/Taipei||RMQ:Taichung Ching Chuang Kang Air Base
Toronto|Ontario|ON|Canada|America/Toronto||YYZ:Toronto Pearson
Quito|Pichincha||Ecuador|America/Guayaquil||UIO:Mariscal Sucre
Brisbane|Queensland|QLD|Australia|Australia/Brisbane||BNE:Brisbane
Luanda|Luanda||Angola|Africa/Luanda||NBJ:Dr. Antonio Agostinho Neto
Osaka|Osaka||Japan|Asia/Tokyo||ITM:Osaka Itami,KIX:Kansai
Kaohsiung|Takao||Taiwan|Asia/Taipei||KHH:Kaohsiung
Guayaquil|Guayas||Ecuador|America/Guayaquil||GYE:José Joaquín de Olmedo
Belo Horizonte|Minas Gerais|MG|Brazil|America/Sao_Paulo||CNF:Tancredo Neves
Salvador|Bahia|BA|Brazil|America/Bahia||SSA:Deputado Luiz Eduardo Magalhães
Abuja|FCT||Nigeria|Africa/Lagos||ABV:Nnamdi Azikiwe
Chicago|Illinois|IL|US|America/Chicago||MDW:Chicago Midway,ORD:Chicago O'Hare
Wenzhou|Zhejiang||China|Asia/Shanghai||WNZ:Wenzhou Longwan
Dakar|Dakar||Senegal|Africa/Dakar||DSS:Blaise Diagne
Haiphong|||Vietnam|Asia/Bangkok||HPH:Cat Bi
Navi Mumbai|Maharashtra|MH|India|Asia/Kolkata||NMI:Navi Mumbai
Mogadishu|Banaadir||Somalia|Africa/Mogadishu||MGQ:Aden Adde
Kumasi|Ashanti||Ghana|Africa/Accra||KMS:Prempeh I
Bandung|West Java||Indonesia|Asia/Jakarta
Huai'an|Jiangsu||China|Asia/Shanghai||HIA:Huai'an Lianshui
Medan|North Sumatra||Indonesia|Asia/Jakarta||KNO:Kualanamu
Lucknow|Uttar Pradesh|UP|India|Asia/Kolkata||LKO:Chaudhary Charan Singh
Ouagadougou|Centre||Burkina Faso|Africa/Ouagadougou||OUA:Ouagadougou Thomas Sankara
Nagpur|Maharashtra|MH|India|Asia/Kolkata||NAG:Dr. Babasaheb Ambedkar
Fortaleza|Ceará|CE|Brazil|America/Fortaleza||FOR:Pinto Martins
Cali|Valle del Cauca||Colombia|America/Bogota||CLO:Alfonso Bonilla Aragon
Perth|Western Australia|WA|Australia|Australia/Perth||PER:Perth
Daegu|Daegu||South Korea|Asia/Seoul||TAE:Daegu
Algiers|Algiers||Algeria|Africa/Algiers||ALG:Houari Boumediene
Nanchang|Jiangxi||China|Asia/Shanghai||KHN:Nanchang Changbei
Baku|Baki||Azerbaijan|Asia/Baku||GYD:Heydar Aliyev
Hohhot|Inner Mongolia||China|Asia/Shanghai||HET:Hohhot Shengle
Nagoya|Aichi||Japan|Asia/Tokyo||NGO:Chubu Centrair
Rome|Latium||Italy|Europe/Rome|Roma|CIA:Ciampino–G. B. Pastine,FCO:Rome–Fiumicino Leonardo da Vinci
Houston|Texas|TX|US|America/Chicago||HOU:William P. Hobby,IAH:George Bush
Mashhad|Razavi Khorasan||Iran|Asia/Tehran||MHD:Mashhad
Yantai|Shandong||China|Asia/Shanghai||YNT:Yantai Penglai
Gaziantep|Gaziantep||Turkey|Europe/Istanbul||GZT:Gaziantep Oğuzeli
Lubumbashi|Haut-Katanga||DR Congo|Africa/Lubumbashi||FBM:Lubumbashi
Manaus|Amazonas|AM|Brazil|America/Manaus||MAO:Eduardo Gomes
Lusaka|Lusaka||Zambia|Africa/Lusaka||LUN:Kenneth Kaunda
Brasília|Federal District|DF|Brazil|America/Sao_Paulo||BSB:Presidente Juscelino Kubitschek
Zhuhai|Guangdong||China|Asia/Shanghai||ZUH:Zhuhai Jinwan
Santo Domingo|Nacional||Dominican Republic|America/Santo_Domingo||SDQ:Las Américas
Lomé|Maritime||Togo|Africa/Lome||LFW:Lomé–Tokoin
Multan|Punjab||Pakistan|Asia/Karachi||MUX:Multan
Havana|Havana||Cuba|America/Havana||HAV:José Martí
Baotou|Inner Mongolia||China|Asia/Shanghai||BAV:Baotou Donghe
Paris|Île-de-France||France|Europe/Paris||CDG:Charles de Gaulle,ORY:Paris-Orly
Coimbatore|Tamil Nadu|TN|India|Asia/Kolkata||CJB:Coimbatore
Port Harcourt|Rivers||Nigeria|Africa/Lagos||PHC:Port Harcourt
Pretoria|Gauteng||South Africa|Africa/Johannesburg
Córdoba|Cordoba||Argentina|America/Argentina/Cordoba||COR:Ingeniero Aeronáutico Ambrosio L.V. Taravella
Mbuji-Mayi|Kasaï-Oriental||DR Congo|Africa/Lubumbashi
Aleppo|Aleppo||Syria|Asia/Damascus||ALP:Aleppo
La Paz|La Paz||Bolivia|America/La_Paz||LPB:El Alto
Lianyungang|Jiangsu||China|Asia/Shanghai||LYG:Lianyungang Huaguoshan
Medellín|Antioquia||Colombia|America/Bogota||MDE:Jose Maria Córdova
Indore|Madhya Pradesh|MP|India|Asia/Kolkata||IDR:Devi Ahilya Bai Holkar
Brazzaville|Brazzaville||Congo|Africa/Brazzaville||BZV:Maya-Maya
Tashkent|Tashkent||Uzbekistan|Asia/Tashkent||TAS:Tashkent
Almaty|Almaty||Kazakhstan|Asia/Almaty||ALA:Almaty
Khartoum|Khartoum||Sudan|Africa/Khartoum||KRT:Khartoum
Hamburg|Hamburg||Germany|Europe/Berlin||HAM:Hamburg Helmut Schmidt
Sapporo|Hokkaido||Japan|Asia/Tokyo||CTS:New Chitose
Accra|Greater Accra||Ghana|Africa/Accra||ACC:Kotoka
Curitiba|Paraná|PR|Brazil|America/Sao_Paulo||CWB:Curitiba-Afonso Pena
Ordos|Inner Mongolia||China|Asia/Shanghai||DSN:Ordos Ejin Horo
Sanaa|Amanat Alasimah||Yemen|Asia/Aden||SAH:Sanaa
Conakry|Conakry||Guinea|Africa/Conakry||CKY:Ahmed Sékou Touré
Tijuana|Baja California||Mexico|America/Tijuana||TIJ:General Abelardo L. Rodriguez
Beirut|Beyrouth||Lebanon|Asia/Beirut||BEY:Beirut Rafic Hariri
Jieyang|Guangdong||China|Asia/Shanghai||SWA:Jieyang Chaoshan
Bucharest|Bucureşti||Romania|Europe/Bucharest|Bucuresti|BBU:Bucharest Băneasa Aurel Vlaicu,OTP:Bucharest Henri Coandă
Kakamega|Kakamega||Kenya|Africa/Nairobi
Tainan|Taiwan||Taiwan|Asia/Taipei||TNN:Tainan Tainan Air Base
Kaduna|Kaduna||Nigeria|Africa/Lagos||KAD:Kaduna
Datong|Shanxi||China|Asia/Shanghai||DAT:Datong Yungang
Davao|Davao||Philippines|Asia/Manila||DVO:Francisco Bangoy
Diyarbakır|Diyarbakır||Turkey|Europe/Istanbul
Santa Cruz de la Sierra|Santa Cruz||Bolivia|America/La_Paz||VVI:Viru Viru
Vadodara|Gujarat|GJ|India|Asia/Kolkata|Baroda|BDQ:Vadodara
Adana|Adana||Turkey|Europe/Istanbul||COV:Çukurova
Abu Dhabi|Abu Dhabi||UAE|Asia/Dubai||AUH:Zayed
Palembang|South Sumatra||Indonesia|Asia/Jakarta
Sharjah|Sharjah||UAE|Asia/Dubai||SHJ:Sharjah
Bhopal|Madhya Pradesh|MP|India|Asia/Kolkata||BHO:Raja Bhoj
Benin City|Edo||Nigeria|Africa/Lagos
Montreal|Quebec|QC|Canada|America/Toronto||YUL:Montreal Pierre Elliott Trudeau
Maracaibo|Zulia||Venezuela|America/Caracas||MAR:La Chinita
Minsk|Minsk City||Belarus|Europe/Minsk||MSQ:Minsk National
Budapest|Budapest||Hungary|Europe/Budapest||BUD:Budapest Liszt Ferenc
Visakhapatnam|Andhra Pradesh|AP|India|Asia/Kolkata|Vizag|VTZ:Alluri Sitarama Raju (Vizag)
Warsaw|Mazovia||Poland|Europe/Warsaw|Warszawa|WAW:Warsaw Chopin,WMI:Warsaw Modlin
Semarang|Central Java||Indonesia|Asia/Jakarta||SRG:Jenderal Ahmad Yani
Puebla|Puebla||Mexico|America/Mexico_City||PBC:Hermanos Serdán
Vienna|Vienna||Austria|Europe/Vienna|Wien|VIE:Vienna
Barcelona|Catalonia||Spain|Europe/Madrid||BCN:Josep Tarradellas Barcelona-El Prat
Patna|Bihar|BR|India|Asia/Kolkata
Mosul|Nineveh||Iraq|Asia/Baghdad
Kampala|Central Region||Uganda|Africa/Kampala||EBB:Entebbe
Xining|Qinghai||China|Asia/Shanghai||XNN:Xining Caojiabao
Rabat|Rabat-Salé-Kénitra||Morocco|Africa/Casablanca||RBA:Rabat-Salé
Recife|Pernambuco|PE|Brazil|America/Recife||REC:Recife Guararapes - Gilberto Freyre
Phoenix|Arizona|AZ|US|America/Phoenix||PHX:Phoenix Sky Harbor
Valencia|Carabobo||Venezuela|America/Caracas||VLN:Arturo Michelena
Ludhiana|Punjab|PB|India|Asia/Kolkata||HWR:Halwara
Yancheng|Jiangsu||China|Asia/Shanghai||YNZ:Yancheng Nanyang
Novosibirsk|Novosibirsk Oblast||Russia|Asia/Novosibirsk||OVB:Novosibirsk Tolmachevo
Erbil|Arbil||Iraq|Asia/Baghdad||EBL:Erbil
Fukuoka|Fukuoka||Japan|Asia/Tokyo||FUK:Fukuoka
Manila|Metro Manila||Philippines|Asia/Manila||MNL:Ninoy Aquino
Querétaro|Querétaro||Mexico|America/Mexico_City||QRO:Querétaro
León|Guanajuato||Mexico|America/Mexico_City||BJX:Guanajuato
Mecca|Mecca Region||Saudi Arabia|Asia/Riyadh|Makkah
Philadelphia|Pennsylvania|PA|US|America/New_York|Philly|PHL:Philadelphia
Phnom Penh|Phnom Penh||Cambodia|Asia/Phnom_Penh||KTI:Techo
Guilin|Guangxi||China|Asia/Shanghai||KWL:Guilin Liangjiang
Damascus|Dimashq||Syria|Asia/Damascus||DAM:Damascus
Quetta|Balochistan||Pakistan|Asia/Karachi||UET:Quetta
Auckland|Auckland||New Zealand|Pacific/Auckland||AKL:Auckland
Isfahan|Isfahan||Iran|Asia/Tehran||IFN:Isfahan Shahid Beheshti
Astana|Nur-Sultan||Kazakhstan|Asia/Almaty|Nur-Sultan|NQZ:Nursultan Nazarbayev
Harare|Harare||Zimbabwe|Africa/Harare||HRE:Robert Gabriel Mugabe
Monrovia|Montserrado||Liberia|Africa/Monrovia||ROB:Roberts
Goiânia|Goiás|GO|Brazil|America/Sao_Paulo||GYN:Santa Genoveva
San Antonio|Texas|TX|US|America/Chicago||SAT:San Antonio
Kobe|Hyogo||Japan|Asia/Tokyo||UKB:Kobe
Stockholm|Stockholm||Sweden|Europe/Stockholm||ARN:Stockholm-Arlanda,VST:Stockholm Västerås
Ciudad Juárez|Chihuahua||Mexico|America/Denver||CJS:Abraham González
Cần Thơ|||Vietnam|Asia/Ho_Chi_Minh||VCA:Can Tho
Munich|Bavaria||Germany|Europe/Berlin|München|MUC:Munich
Khulna|Khulna||Bangladesh|Asia/Dhaka
Belém|Pará|PA|Brazil|America/Belem||BEL:Val de Cans Júlio Cezar Ribeiro
Yekaterinburg|Sverdlovsk||Russia|Asia/Yekaterinburg||SVX:Koltsovo
Porto Alegre|Rio Grande do Sul|RS|Brazil|America/Sao_Paulo||POA:Porto Alegre-Salgado Filho
Yinchuan|Ningxia Hui Autonomous Region||China|Asia/Shanghai||INC:Yinchuan Hedong
Nashik|Maharashtra|MH|India|Asia/Kolkata||ISK:Nashik
Asunción|Asunción||Paraguay|America/Asuncion||ASU:Silvio Pettirossi
Yiwu|Zhejiang||China|Asia/Shanghai||YIW:Yiwu
Makassar|South Sulawesi||Indonesia|Asia/Makassar||UPG:Sultan Hasanuddin
Adelaide|South Australia|SA|Australia|Australia/Adelaide||ADL:Adelaide
Quanzhou|Fujian||China|Asia/Shanghai||JJN:Quanzhou Jinjiang
Kyoto|Kyoto||Japan|Asia/Tokyo
Kuala Lumpur|Kuala Lumpur||Malaysia|Asia/Kuala_Lumpur||KUL:Kuala Lumpur,SZB:Sultan Abdul Aziz Shah
Kayseri|Kayseri||Turkey|Europe/Istanbul||ASR:Kayseri Erkilet
Karaj|Alborz Province||Iran|Asia/Tehran||PYK:Payam
Kathmandu|Bagmati Province||Nepal|Asia/Kathmandu||KTM:Tribhuvan
Daejeon|Daejeon||South Korea|Asia/Seoul
Konya|Konya||Turkey|Europe/Istanbul||KYA:Konya
Tabriz|East Azerbaijan||Iran|Asia/Tehran||TBZ:Tabriz
Kharkiv|Kharkiv||Ukraine|Europe/Kiev|Kharkov
San Diego|California|CA|US|America/Los_Angeles||SAN:San Diego
Gwangju|Gwangju||South Korea|Asia/Seoul
Zhanjiang|Guangdong||China|Asia/Shanghai||ZHA:Zhanjiang Wuchuan
Rajkot|Gujarat|GJ|India|Asia/Kolkata||HSR:Rajkot
Luoyang|Henan||China|Asia/Shanghai||LYA:Luoyang Beijiao
Guadalajara|Jalisco||Mexico|America/Mexico_City||GDL:Guadalajara
Huế|||Vietnam|Asia/Bangkok||HUI:Phu Bai
Milan|Lombardy||Italy|Europe/Rome|Milano|LIN:Milano Linate,MXP:Milan Malpensa
N'Djamena|N'Djaména||Chad|Africa/Ndjamena||NDJ:N'Djamena
Antananarivo|Analamanga||Madagascar|Indian/Antananarivo||TNR:Ivato
Douala|Littoral||Cameroon|Africa/Douala||DLA:Douala
Antalya|Antalya||Turkey|Europe/Istanbul||AYT:Antalya
Basrah|Basra||Iraq|Asia/Baghdad||BSR:Basra
Dallas|Texas|TX|US|America/Chicago||DAL:Dallas Love Field,DFW:Dallas Fort Worth
Saitama|Saitama||Japan|Asia/Tokyo
Niamey|Niamey||Niger|Africa/Niamey||NIM:Diori Hamani
Calgary|Alberta|AB|Canada|America/Edmonton||YYC:Calgary
Tripoli|Tripoli||Libya|Africa/Tripoli||MJI:Mitiga
Medina|Medina Region||Saudi Arabia|Asia/Riyadh|Madinah|MED:Prince Mohammad Bin Abdulaziz
Yaoundé|Centre||Cameroon|Africa/Douala||NSI:Yaoundé Nsimalen
Batam|Riau||Indonesia|Asia/Jakarta||BTH:Hang Nadim
Da Nang|||Vietnam|Asia/Ho_Chi_Minh||DAD:Da Nang
Amman|Amman||Jordan|Asia/Amman||ADJ:Marka (Amman Civil),AMM:Queen Alia
Belgrade|Central Serbia||Serbia|Europe/Belgrade||BEG:Belgrade Nikola Tesla
Biên Hòa|||Vietnam|Asia/Ho_Chi_Minh
Montevideo|Montevideo||Uruguay|America/Montevideo||MVD:Carrasco General Cesáreo L. Berisso
Nizhny Novgorod|Nizhny Novgorod Oblast||Russia|Europe/Moscow||GOJ:Nizhny Novgorod Strigino
Maputo|Maputo City||Mozambique|Africa/Maputo||MPM:Maputo
Dammam|Eastern Province||Saudi Arabia|Asia/Riyadh||DMM:King Fahd
Shiraz|Fars||Iran|Asia/Tehran||SYZ:Shiraz Shahid Dastghaib
Kananga|Kasai-Central||DR Congo|Africa/Lubumbashi
Kazan|Tatarstan Republic||Russia|Europe/Moscow||KZN:Kazan
Barquisimeto|Lara||Venezuela|America/Caracas||BRM:Jacinto Lara
Port-au-Prince|Ouest||Haiti|America/Port-au-Prince||PAP:Toussaint Louverture
Suwon|Gyeonggi-do||South Korea|Asia/Seoul
Callao|Callao||Peru|America/Lima
Karbala|Karbala||Iraq|Asia/Baghdad
Mombasa|Mombasa||Kenya|Africa/Nairobi||MBA:Moi
Mandalay|Mandalay||Myanmar|Asia/Yangon||MDL:Mandalay
Srinagar|Jammu and Kashmir|JK|India|Asia/Kolkata||SXR:Srinagar
Barranquilla|Atlántico||Colombia|America/Bogota||BAQ:Ernesto Cortissoz
Chelyabinsk|Chelyabinsk||Russia|Asia/Yekaterinburg||CEK:Kurchatov Chelyabinsk
Mérida|Yucatán||Mexico|America/Merida||MID:Manuel Crescencio Rejón
Hiroshima|Hiroshima||Japan|Asia/Tokyo||HIJ:Hiroshima
Santiago de los Caballeros|Santiago||Dominican Republic|America/Santo_Domingo||STI:Cibao
Shymkent|Shymkent||Kazakhstan|Asia/Almaty||CIT:Shymkent
Matola|Maputo Province||Mozambique|Africa/Maputo
Arequipa|Arequipa||Peru|America/Lima||AQP:Rodríguez Ballón
Fes|Fès-Meknès||Morocco|Africa/Casablanca||FEZ:Fes Saïss
Nouakchott|||Mauritania|Africa/Nouakchott||NKC:Nouakchott–Oumtounsy
Kisangani|Tshopo||DR Congo|Africa/Lubumbashi||FKI:Bangoka
Omsk|Omsk||Russia|Asia/Omsk||OMS:Omsk Central
Pekanbaru|Riau||Indonesia|Asia/Jakarta
Bandar Lampung|Lampung||Indonesia|Asia/Jakarta
Prague|Hlavní město Praha||Czechia|Europe/Prague|Praha|PRG:Václav Havel Prague
Varanasi|Uttar Pradesh|UP|India|Asia/Kolkata||VNS:Lal Bahadur Shastri
Samara|Samara Oblast||Russia|Europe/Samara||KUF:Kurumoch
Amritsar|Punjab|PB|India|Asia/Kolkata||ATQ:Sri Guru Ram Das Ji
Birmingham|England||UK|Europe/London||BHX:Birmingham
Copenhagen|Capital Region||Denmark|Europe/Copenhagen|København|CPH:Copenhagen Kastrup
Sofia|Sofia-Capital||Bulgaria|Europe/Sofia||SOF:Sofia
Yerevan|Yerevan||Armenia|Asia/Yerevan||EVN:Zvartnots
Vijayawada|Andhra Pradesh|AP|India|Asia/Kolkata||VGA:Vijayawada
Monterrey|Nuevo León||Mexico|America/Monterrey||MTY:Monterrey
Kigali|Kigali||Rwanda|Africa/Kigali||KGL:Kigali
Rostov-on-Don|Rostov||Russia|Europe/Moscow
Ufa|Bashkortostan Republic||Russia|Asia/Yekaterinburg||UFA:Ufa
Ranchi|Jharkhand|JH|India|Asia/Kolkata
Lilongwe|Central Region||Malawi|Africa/Blantyre||LLW:Kamuzu
Maiduguri|Borno||Nigeria|Africa/Lagos||MIU:Maiduguri
Mwanza|Mwanza||Tanzania|Africa/Dar_es_Salaam||MWZ:Mwanza
Ulsan|Ulsan||South Korea|Asia/Seoul
Sendai|Miyagi||Japan|Asia/Tokyo||SDJ:Sendai
Krasnoyarsk|Krasnoyarskiy||Russia|Asia/Krasnoyarsk||KJA:Krasnoyarsk
Oslo|Oslo||Norway|Europe/Oslo||OSL:Oslo
Ilorin|Kwara||Nigeria|Africa/Lagos||ILR:General Tunde Idiagbon
Aden|Aden||Yemen|Asia/Aden||ADE:Aden
Trujillo|La Libertad||Peru|America/Lima||TRU:Capitán FAP Carlos Martínez de Pinillos
Gqeberha|Eastern Cape||South Africa|Africa/Johannesburg|Port Elizabeth|PLZ:Chief Dawid Stuurman
Tbilisi|T'bilisi||Georgia|Asia/Tbilisi||TBS:Tbilisi
Voronezh|Voronezj||Russia|Europe/Moscow
Jos|Plateau||Nigeria|Africa/Lagos
Sokoto|Sokoto||Nigeria|Africa/Lagos||SKO:Sadiq Abubakar III
Tangier|Tanger-Tetouan-Al Hoceima||Morocco|Africa/Casablanca||TNG:Tangier Ibn Battuta
Mexicali|Baja California||Mexico|America/Tijuana
Pointe-Noire|Pointe-Noire||Congo|Africa/Brazzaville||PNR:Antonio Agostinho-Neto
Maceió|Alagoas|AL|Brazil|America/Maceio||MCZ:Zumbi dos Palmares
Campinas|São Paulo|SP|Brazil|America/Sao_Paulo||VCP:Viracopos
Sanya|Hainan||China|Asia/Shanghai||SYX:Sanya Phoenix
Rangpur|Rangpur Division||Bangladesh|Asia/Dhaka
Kirkuk|Kirkuk||Iraq|Asia/Baghdad||KIK:Kirkuk
Ashgabat|Ashgabat||Turkmenistan|Asia/Ashgabat||ASB:Ashgabat
Raipur|Chhattisgarh|CG|India|Asia/Kolkata
Changwon|Gyeongsangnam-do||South Korea|Asia/Seoul
Cologne|North Rhine-Westphalia||Germany|Europe/Berlin|Köln|CGN:Cologne Bonn
Dublin|Leinster||Ireland|Europe/Dublin||DUB:Dublin
Tiruchirappalli|Tamil Nadu|TN|India|Asia/Kolkata|Trichy|TRZ:Tiruchirappalli
Brussels|Brussels Capital||Belgium|Europe/Brussels|Bruxelles|BRU:Brussels
Zamboanga|Zamboanga Peninsula||Philippines|Asia/Manila||ZAM:Zamboanga
Ottawa|Ontario|ON|Canada|America/Toronto||YOW:Ottawa Macdonald-Cartier
Volgograd|Volgograd Oblast||Russia|Europe/Volgograd||VOG:Volgograd
Edmonton|Alberta|AB|Canada|America/Edmonton||YEG:Edmonton
Odesa|Odessa||Ukraine|Europe/Kiev|Odessa
Jacksonville|Florida|FL|US|America/New_York||JAX:Jacksonville
San Jose|California|CA|US|America/Los_Angeles||SJC:Mineta San Jose
Marrakesh|Marrakesh-Safi||Morocco|Africa/Casablanca||RAK:Marrakesh Menara
Guatemala City|Guatemala||Guatemala|America/Guatemala||GUA:La Aurora
Perm|Perm||Russia|Asia/Yekaterinburg||PEE:Perm
Chiba|Chiba||Japan|Asia/Tokyo
Ciudad Guayana|Bolívar||Venezuela|America/Caracas||PZO:General Manuel Carlos Piar
Austin|Texas|TX|US|America/Chicago||AUS:Austin Bergstrom
Managua|Managua||Nicaragua|America/Managua||MGA:Augusto C. Sandino (Managua)
Jerusalem|Jerusalem||Israel|Asia/Jerusalem
Chandigarh|Chandigarh||India|Asia/Kolkata||IXC:Shaheed Bhagat Singh
Dnipro|Dnipropetrovsk Oblast||Ukraine|Europe/Kiev
Cebu|Central Visayas||Philippines|Asia/Manila||CEB:Mactan Cebu
Guwahati|Assam|AS|India|Asia/Kolkata|Gauhati|GAU:Lokpriya Gopinath Bordoloi
Enugu|Enugu||Nigeria|Africa/Lagos||ENU:Akanu Ibiam
Rosario|Santa Fe||Argentina|America/Argentina/Cordoba||ROS:Rosario Islas Malvinas
Padang|West Sumatra||Indonesia|Asia/Jakarta||PDG:Minangkabau
Kitakyushu|Fukuoka||Japan|Asia/Tokyo||KKJ:Kitakyushu
Taiz|Taizz||Yemen|Asia/Aden
Kingston|Kingston||Jamaica|America/Jamaica||KIN:Norman Manley
Chihuahua|Chihuahua||Mexico|America/Chihuahua||CUU:General Roberto Fierro Villalobos
Naypyidaw|Nay Pyi Taw||Myanmar|Asia/Yangon||NYT:Nay Pyi Taw
Eskişehir|Eskişehir||Turkey|Europe/Istanbul||AOE:Hasan Polatkan
São Luís|Maranhão|MA|Brazil|America/Fortaleza||SLZ:Marechal Cunha Machado
Cartagena|Bolívar||Colombia|America/Bogota||CTG:Rafael Nuñez
Columbus|Ohio|OH|US|America/New_York||CMH:John Glenn Columbus
Sialkot|Punjab||Pakistan|Asia/Karachi||SKT:Sialkot
Charlotte|North Carolina|NC|US|America/New_York||CLT:Charlotte Douglas
Naples|Campania||Italy|Europe/Rome|Napoli|NAP:Naples
Campo Grande|Mato Grosso do Sul|MS|Brazil|America/Campo_Grande
Bobo-Dioulasso|Hauts-Bassins||Burkina Faso|Africa/Ouagadougou||BOY:Bobo Dioulasso
Blantyre|Southern Region||Malawi|Africa/Blantyre||BLZ:Chileka
Donetsk|Donetsk||Ukraine|Europe/Kiev
Qom|Qom||Iran|Asia/Tehran
Bishkek|Bishkek||Kyrgyzstan|Asia/Bishkek||BSZ:Manas
Krasnodar|Krasnodarskiy||Russia|Europe/Moscow||KRR:Krasnodar Pashkovsky
Natal|Rio Grande do Norte|RN|Brazil|America/Fortaleza||NAT:Rio Grande do Norte São Gonçalo do Amarante–Governador Aluízio Alves
Cancún|Quintana Roo||Mexico|America/Cancun||CUN:Cancún
Indianapolis|Indiana|IN|US|America/Indiana/Indianapolis||IND:Indianapolis
Bhubaneswar|Odisha|OD|India|Asia/Kolkata||BBI:Biju Patnaik
Zhoushan|Zhejiang||China|Asia/Shanghai||HSN:Zhoushan Putuoshan
Qiqihar|Heilongjiang||China|Asia/Shanghai||NDG:Qiqihar Sanjiazi
Sulaymaniyah|Sulaymaniyah||Iraq|Asia/Baghdad
Marseille|Provence-Alpes-Côte d'Azur||France|Europe/Paris||MRS:Marseille Provence
Teresina|Piauí|PI|Brazil|America/Fortaleza
Rotterdam|South Holland||Netherlands|Europe/Amsterdam||RTM:Rotterdam The Hague
Samarinda|East Kalimantan||Indonesia|Asia/Makassar
Johor Bahru|Johor||Malaysia|Asia/Kuala_Lumpur||JHB:Senai
Cheongju|North Chungcheong||South Korea|Asia/Seoul||CJJ:Cheongju
Tegucigalpa|Francisco Morazán||Honduras|America/Tegucigalpa
Thanh Hóa|||Vietnam|Asia/Bangkok
Turin|Piedmont||Italy|Europe/Rome|Torino|TRN:Turin
Al Ain|Abu Dhabi||UAE|Asia/Dubai||AAN:Al Ain
Libreville|Estuaire||Gabon|Africa/Libreville||LBV:Libreville Leon M'ba
Saratov|Saratovskaya Oblast||Russia|Europe/Saratov||GSV:Gagarin
Ulaanbaatar|Ulaanbaatar||Mongolia|Asia/Ulaanbaatar|Ulan Bator|UBN:Ulaanbaatar Chinggis Khaan
Takeo|Takeo||Cambodia|Asia/Phnom_Penh
Cochabamba|Cochabamba||Bolivia|America/La_Paz||CBB:Jorge Wilsterman
Ahvaz|Khuzestan||Iran|Asia/Tehran||AWZ:Qasem Soleimani
Vientiane|Vientiane Prefecture||Laos|Asia/Vientiane||VTE:Wattay
Pietermaritzburg|KwaZulu-Natal||South Africa|Africa/Johannesburg
Bouaké|Vallée du Bandama||Ivory Coast|Africa/Abidjan
San Francisco|California|CA|US|America/Los_Angeles|SF|SFO:San Francisco
Valencia|Valencia||Spain|Europe/Madrid||VLC:Valencia
João Pessoa|Paraíba|PB|Brazil|America/Fortaleza||JPA:Presidente Castro Pinto
Bukavu|South Kivu||DR Congo|Africa/Lubumbashi
Kraków|Lesser Poland||Poland|Europe/Warsaw||KRK:Kraków John Paul II
Barcelona|Anzoátegui||Venezuela|America/Caracas||BLA:General José Antonio Anzoategui
Bangui|Bangui||Central African Rep.|Africa/Bangui||BGF:Bangui M'Poko
Hermosillo|Sonora||Mexico|America/Hermosillo||HMO:General Ignacio L. Pesqueira
Culiacán|Sinaloa||Mexico|America/Mazatlan||CUL:Bachigualato Federal
Oran|Oran||Algeria|Africa/Algiers
Freetown|Western Area||Sierra Leone|Africa/Freetown||FNA:Lungi
San Pedro Sula|Cortés||Honduras|America/Tegucigalpa||SAP:Ramón Villeda Morales
Niigata|Niigata||Japan|Asia/Tokyo||KIJ:Niigata
Muscat|Muscat||Oman|Asia/Muscat||MCT:Muscat
Zarqa|Zarqa||Jordan|Asia/Amman
Vinh|||Vietnam|Asia/Bangkok
Thiruvananthapuram|Kerala|KL|India|Asia/Kolkata|Trivandrum|TRV:Thiruvananthapuram
Seattle|Washington|WA|US|America/Los_Angeles||SEA:Seattle–Tacoma
Port Said|Port Said||Egypt|Africa/Cairo||PSD:Port Said
Cúcuta|Norte de Santander||Colombia|America/Bogota
Homs|Homs||Syria|Asia/Damascus
Ibb|Ibb||Yemen|Asia/Aden
Nampula|Nampula||Mozambique|Africa/Maputo||APL:Nampula
Bujumbura|Bujumbura Mairie||Burundi|Africa/Bujumbura||BJM:Bujumbura Melchior Ndadaye
Tyumen|Tyumen' Oblast||Russia|Asia/Yekaterinburg||TJM:Roshchino
Erzurum|Erzurum||Turkey|Europe/Istanbul
Dodoma|Dodoma||Tanzania|Africa/Dar_es_Salaam
Rajshahi|Rajshahi Division||Bangladesh|Asia/Dhaka
Ipoh|Perak||Malaysia|Asia/Kuala_Lumpur||IPH:Sultan Azlan Shah
Benghazi|Banghazi||Libya|Africa/Tripoli||BEN:Benina
Malatya|Malatya||Turkey|Europe/Istanbul
Winnipeg|Manitoba|MB|Canada|America/Winnipeg||YWG:Winnipeg James Armstrong Richardson
Andijon|Andijon||Uzbekistan|Asia/Tashkent
Buraydah|Al-Qassim Region||Saudi Arabia|Asia/Riyadh||ELQ:Prince Naif bin Abdulaziz
Morelia|Michoacán||Mexico|America/Mexico_City||MLM:General Francisco J. Mujica
Riga|Riga||Latvia|Europe/Riga||RIX:Riga
Amsterdam|North Holland||Netherlands|Europe/Amsterdam||AMS:Amsterdam Schiphol
Cagayan de Oro|Northern Mindanao||Philippines|Asia/Manila||CGY:Laguindingan
Kumamoto|Kumamoto||Japan|Asia/Tokyo||KMJ:Kumamoto
Serang|Banten||Indonesia|Asia/Jakarta
Abeokuta|Ogun||Nigeria|Africa/Lagos
Al Hudaydah|Al Hudaydah||Yemen|Asia/Aden
Akure|Ondo||Nigeria|Africa/Lagos
Denver|Colorado|CO|US|America/Denver||DEN:Denver
Muzaffarabad|Azad Kashmir||Pakistan|Asia/Karachi
Okayama|Okayama||Japan|Asia/Tokyo||OKJ:Okayama Momotaro
San Luis Potosí|San Luis Potosí||Mexico|America/Monterrey
Aguascalientes|Aguascalientes||Mexico|America/Mexico_City||AGU:Aguascalientes
General Santos|Soccsksargen||Philippines|Asia/Manila||GES:General Santos
Lviv|Lviv||Ukraine|Europe/Kiev
Namangan|Namangan||Uzbekistan|Asia/Tashkent
Zaporizhzhia|Zaporizhzhya Oblast||Ukraine|Europe/Kiev
Zanzibar|Zanzibar Urban/West||Tanzania|Africa/Dar_es_Salaam||ZNZ:Abeid Amani Karume
Saltillo|Coahuila||Mexico|America/Monterrey
Latakia|Latakia||Syria|Asia/Damascus
Santo Domingo Este|Santo Domingo||Dominican Republic|America/Santo_Domingo
Suez|Suez||Egypt|Africa/Cairo
Agadir|Souss-Massa||Morocco|Africa/Casablanca||AGA:Al Massira
Sarajevo|Federation of B&H||Bosnia|Europe/Sarajevo||SJJ:Sarajevo
Balikpapan|East Kalimantan||Indonesia|Asia/Makassar||BPN:Sultan Aji Muhammad Sulaiman Sepinggan
Bauchi|Bauchi||Nigeria|Africa/Lagos||BCU:Sir Abubakar Tafawa Balewa Bauchi State
Shizuoka|Shizuoka||Japan|Asia/Tokyo||FSZ:Mount Fuji Shizuoka
Tunis|Tūnis||Tunisia|Africa/Tunis||TUN:Tunis Carthage
Washington, DC|||US|America/New_York|District of Columbia,DC|DCA:Ronald Reagan Washington National,IAD:Washington Dulles
Nashville|Tennessee|TN|US|America/Chicago||BNA:Nashville
Ta'if|Mecca Region||Saudi Arabia|Asia/Riyadh||TIF:Taif
Beira|Sofala||Mozambique|Africa/Maputo||BEW:Beira
Zaragoza|Aragon||Spain|Europe/Madrid||ZAZ:Zaragoza
Seville|Andalusia||Spain|Europe/Madrid|Sevilla|SVQ:Seville
Pontianak|West Kalimantan||Indonesia|Asia/Pontianak||PNK:Supadio
Oklahoma City|Oklahoma|OK|US|America/Chicago||OKC:OKC Will Rogers World
Yuncheng|Shanxi||China|Asia/Shanghai||YCU:Yuncheng Yanhu
Dushanbe|Dushanbe||Tajikistan|Asia/Dushanbe||DYU:Dushanbe
Cotonou|Littoral||Benin|Africa/Porto-Novo||COO:Cotonou Cadjehoun
El Paso|Texas|TX|US|America/Denver||ELP:El Paso
Wrocław|Lower Silesia||Poland|Europe/Warsaw||WRO:Copernicus Wrocław
Denpasar|Bali||Indonesia|Asia/Makassar|Bali|DPS:Denpasar I Gusti Ngurah Rai
Katsina|Katsina||Nigeria|Africa/Lagos
E'zhou|Hubei||China|Asia/Shanghai||EHU:Ezhou Huahu
Tabuk|Tabuk Region||Saudi Arabia|Asia/Riyadh||TUU:Prince Sultan bin Abdulaziz
Bulawayo|Bulawayo||Zimbabwe|Africa/Harare||BUQ:Joshua Mqabuko Nkomo
Aracaju|Sergipe|SE|Brazil|America/Maceio
Athens|Attica||Greece|Europe/Athens|Athina|ATH:Athens Eleftherios Venizelos
Zagreb|City of Zagreb||Croatia|Europe/Zagreb||ZAG:Zagreb Franjo Tuđman
Vancouver|British Columbia|BC|Canada|America/Vancouver||YVR:Vancouver
Helsinki|Uusimaa||Finland|Europe/Helsinki||HEL:Helsinki Vantaa
Acapulco|Guerrero||Mexico|America/Mexico_City||ACA:General Juan N. Álvarez
Banjarmasin|South Kalimantan||Indonesia|Asia/Makassar
Puducherry|Puducherry||India|Asia/Kolkata|Pondicherry
Boston|Massachusetts|MA|US|America/New_York||BOS:Boston Logan
Portland|Oregon|OR|US|America/Los_Angeles||PDX:Portland
Frankfurt|Hesse||Germany|Europe/Berlin||FRA:Frankfurt Main,HHN:Frankfurt-Hahn
Macau|||Macau|Asia/Macau|Macao|MFM:Macau
Palermo|Sicily||Italy|Europe/Rome||PMO:Falcone–Borsellino
Izhevsk|Udmurtiya Republic||Russia|Europe/Samara
Colombo|Western||Sri Lanka|Asia/Colombo||CMB:Bandaranaike Colombo,RML:Colombo Ratmalana
Maturín|Monagas||Venezuela|America/Caracas
Detroit|Michigan|MI|US|America/Detroit||DTW:Detroit Metropolitan Wayne County
Osogbo|Osun||Nigeria|Africa/Lagos
Las Vegas|Nevada|NV|US|America/Los_Angeles|Vegas|LAS:Harry Reid
Gold Coast|Queensland|QLD|Australia|Australia/Brisbane||OOL:Gold Coast
Łódź|Łódź Voivodeship||Poland|Europe/Warsaw||LCJ:Łódź Władysław Reymont
Al Ahmadi|Al Ahmadi||Kuwait|Asia/Kuwait
Cuenca|Azuay||Ecuador|America/Guayaquil
Chisinau|Chișinău Municipality||Moldova|Europe/Chisinau||RMO:Chişinău
Jambi|Jambi||Indonesia|Asia/Jakarta
Kochi|Kerala|KL|India|Asia/Kolkata|Cochin|COK:Cochin
Memphis|Tennessee|TN|US|America/Chicago||MEM:Frederick W. Smith
Barnaul|Altai Krai||Russia|Asia/Barnaul||BAX:Barnaul Gherman Titov
Piura|Piura||Peru|America/Lima
Ndola|Copperbelt||Zambia|Africa/Lusaka||NLA:Simon Mwansa Kapwepwe
Ulyanovsk|Ulyanovsk||Russia|Europe/Ulyanovsk
Djibouti|Djibouti||Djibouti|Africa/Djibouti||JIB:Djibouti-Ambouli
Glasgow|Scotland||UK|Europe/London||GLA:Glasgow,PIK:Glasgow Prestwick
Louisville|Kentucky|KY|US|America/Kentucky/Louisville||SDF:Louisville Muhammad Ali
Irkutsk|Irkutsk Oblast||Russia|Asia/Irkutsk||IKT:Irkutsk
Al Mansurah|Dakahlia||Egypt|Africa/Cairo
Kermanshah|Kermanshah||Iran|Asia/Tehran
Düsseldorf|North Rhine-Westphalia||Germany|Europe/Berlin||DUS:Düsseldorf
Khabarovsk|Khabarovsk||Russia|Asia/Vladivostok
Cuiabá|Mato Grosso|MT|Brazil|America/Cuiaba||CGB:Várzea Grande–Marechal Rondon
Arusha|Arusha||Tanzania|Africa/Dar_es_Salaam||JRO:Kilimanjaro
Stuttgart|Baden-Württemberg||Germany|Europe/Berlin||STR:Stuttgart
Chiclayo|Lambayeque||Peru|America/Lima||CIX:Capitán FAP José A. Quiñones González
Yaroslavl|Jaroslavl||Russia|Europe/Moscow||IAR:Golden Ring Yaroslavl
Gothenburg|Västra Götaland||Sweden|Europe/Stockholm|Göteborg|GOT:Göteborg Landvetter
Ha'il|Ha'il Region||Saudi Arabia|Asia/Riyadh||HAS:Hail
Vladivostok|Primorskiy (Maritime) Kray||Russia|Asia/Vladivostok||VVO:Vladivostok
Tuxtla Gutiérrez|Chiapas||Mexico|America/Merida
Islamabad|Islamabad||Pakistan|Asia/Karachi||ISB:Islamabad
Lubango|Huíla||Angola|Africa/Luanda
Pokhara|Province 4||Nepal|Asia/Kathmandu||PHH:Pokhara
Makhachkala|Dagestan||Russia|Europe/Moscow||MCX:Makhachkala Uytash
Huambo|Huambo||Angola|Africa/Luanda
Samarkand|Samarqand||Uzbekistan|Asia/Samarkand||SKD:Samarkand
Kagoshima|Kagoshima||Japan|Asia/Tokyo||KOJ:Kagoshima
Mukalla|Muhafazat Hadramaout||Yemen|Asia/Aden||RIY:Riyan
Rasht|Gilan||Iran|Asia/Tehran
Málaga|Andalusia||Spain|Europe/Madrid||AGP:Málaga-Costa del Sol
Dortmund|North Rhine-Westphalia||Germany|Europe/Berlin||DTM:Dortmund
Baltimore|Maryland|MD|US|America/New_York||BWI:Baltimore Washington Thurgood Marshall
Bucaramanga|Santander||Colombia|America/Bogota
Genoa|Liguria||Italy|Europe/Rome||GOA:Genoa Cristoforo Colombo
Nha Trang|||Vietnam|Asia/Ho_Chi_Minh||CXR:Cam Ranh Cam Ranh Air Base
Malacca|Melaka||Malaysia|Asia/Kuala_Lumpur
Kerman|Kerman||Iran|Asia/Tehran||KER:Ayatollah Hashemi Rafsanjani
Urmia|West Azerbaijan||Iran|Asia/Tehran
Tanta|Gharbia||Egypt|Africa/Cairo
Calamba|Calabarzon||Philippines|Asia/Manila
Herat|Herat||Afghanistan|Asia/Kabul||HEA:Herat - Khwaja Abdullah Ansari
Tomsk|Tomsk Oblast||Russia|Asia/Tomsk||TOF:Tomsk Kamov
Nakuru|Nakuru||Kenya|Africa/Nairobi
Hamilton|Ontario|ON|Canada|America/Toronto||YHM:John C. Munro Hamilton
Irbid|Irbid||Jordan|Asia/Amman
Manchester|England||UK|Europe/London||MAN:Manchester
Kota Bharu|Kelantan||Malaysia|Asia/Kuala_Lumpur
Nyala|Southern Darfur||Sudan|Africa/Khartoum
Dresden|Saxony||Germany|Europe/Berlin||DRS:Dresden
Orenburg|Orenburg Oblast||Russia|Asia/Yekaterinburg
Albuquerque|New Mexico|NM|US|America/Denver||ABQ:Albuquerque Sunport
Asmara|Maekel||Eritrea|Africa/Asmara
Milwaukee|Wisconsin|WI|US|America/Chicago||MKE:General Mitchell
Gombe|Gombe||Nigeria|Africa/Lagos
Hamhung|Hamgyong-namdo||North Korea|Asia/Pyongyang
Kemerovo|Kemerovo Oblast||Russia|Asia/Novokuznetsk||KEJ:Alexei Leonov Kemerovo
Nasiriyah|Dhi Qar||Iraq|Asia/Baghdad
Bloemfontein|Orange Free State||South Africa|Africa/Johannesburg||BFN:Bram Fischer
Santiago de Cuba|Santiago de Cuba||Cuba|America/Havana||SCU:Antonio Maceo
Benguela|Benguela||Angola|Africa/Luanda
Zahedan|Sistan and Baluchestan||Iran|Asia/Tehran||ZAH:Zahedan
Kozhikode|Kerala|KL|India|Asia/Kolkata|Calicut|CCJ:Calicut
Pristina|Pristina||Kosovo|Europe/Belgrade||PRN:Priština Adem Jashari
Cabinda|Cabinda||Angola|Africa/Luanda
Porto Velho|Rondônia|RO|Brazil|America/Porto_Velho||PVH:Governador Jorge Teixeira de Oliveira
San Miguel de Tucumán|Tucuman||Argentina|America/Argentina/Tucuman||TUC:Teniente Benjamín Matienzo
Kuantan|Pahang||Malaysia|Asia/Kuala_Lumpur
Sevastopol|Sevastopol City||Ukraine|Europe/Simferopol
Bremen|Bremen||Germany|Europe/Berlin||BRE:Bremen
Owerri|Imo||Nigeria|Africa/Lagos
Tucson|Arizona|AZ|US|America/Phoenix||TUS:Tucson
Vilnius|Vilnius||Lithuania|Europe/Vilnius||VNO:Vilnius
Fresno|California|CA|US|America/Los_Angeles||FAT:Fresno Yosemite
Mbeya|Mbeya||Tanzania|Africa/Dar_es_Salaam
Calabar|Cross River||Nigeria|Africa/Lagos
Oujda|Oriental||Morocco|Africa/Casablanca||OUD:Oujda Angads
Ryazan'|Ryazan Oblast||Russia|Europe/Moscow
Mersin|Mersin||Turkey|Europe/Istanbul
Leeds|England||UK|Europe/London||LBA:Leeds Bradford
Poznań|Greater Poland||Poland|Europe/Warsaw||POZ:Poznań-Ławica
Astrakhan|Astrakhan||Russia|Europe/Astrakhan||ASF:Astrakhan Narimanovo Boris M. Kustodiev
Ar Raqqah|Ar-Raqqah||Syria|Asia/Damascus
Quebec City|Quebec|QC|Canada|America/Toronto||YQB:Quebec Jean Lesage
Ibagué|Tolima||Colombia|America/Bogota
Assiut|Asyut||Egypt|Africa/Cairo||ATZ:Asyut
Hamadan|Hamadan||Iran|Asia/Tehran
Surakarta|Central Java||Indonesia|Asia/Jakarta||SOC:Adisoemarmo
San Salvador|San Salvador||El Salvador|America/El_Salvador||SAL:El Salvador Saint Óscar Arnulfo Romero y Galdámez
Van|Van||Turkey|Europe/Istanbul
Sacramento|California|CA|US|America/Los_Angeles||SMF:Sacramento
Penza|Penza||Russia|Europe/Moscow
Mazar-e Sharif|Balkh||Afghanistan|Asia/Kabul||MZR:Mazar-i-Sharif
Kandahar|Kandahar||Afghanistan|Asia/Kabul||KDH:Ahmad Shah Baba
Dehradun|Uttarakhand|UK|India|Asia/Kolkata
Lyon|Auvergne-Rhône-Alpes||France|Europe/Paris||LYS:Lyon Saint-Exupéry
Salta|Salta||Argentina|America/Argentina/Salta||SLA:Martín Miguel de Güemes
Qui Nhon|||Vietnam|Asia/Ho_Chi_Minh
Al Fayyum|Faiyum||Egypt|Africa/Cairo
Utsunomiya|Tochigi||Japan|Asia/Tokyo
Lisbon|Lisbon||Portugal|Europe/Lisbon|Lisboa|LIS:Lisbon Humberto Delgado
Siliguri|West Bengal|WB|India|Asia/Kolkata||IXB:Bagdogra
Nuremberg|Bavaria||Germany|Europe/Berlin||NUE:Nuremberg
Hanover|Lower Saxony||Germany|Europe/Berlin||HAJ:Hannover
Edinburgh|Scotland||UK|Europe/London||EDI:Edinburgh
Macapá|Amapá|AP|Brazil|America/Belem
Toulouse|Occitanie||France|Europe/Paris||TLS:Toulouse-Blagnac
Matsuyama|Ehime||Japan|Asia/Tokyo||MYJ:Matsuyama
Atlanta|Georgia|GA|US|America/New_York||ATL:Hartsfield Jackson Atlanta
Lipetsk|Lipetsk Oblast||Russia|Europe/Moscow
Florianópolis|Santa Catarina|SC|Brazil|America/Sao_Paulo||FLN:Hercílio Luz
Newcastle|New South Wales|NSW|Australia|Australia/Sydney||NTL:Newcastle
Kirov|Kirov||Russia|Europe/Kirov
Kashgar|Xinjiang||China|Asia/Urumqi||KHG:Kashgar Laining
Najran|Najran Region||Saudi Arabia|Asia/Riyadh
Leipzig|Saxony||Germany|Europe/Berlin||LEJ:Leipzig Halle
Arak|Markazi||Iran|Asia/Tehran
Homyel'|Gomel Oblast||Belarus|Europe/Minsk
Aktobe|Aqtobe||Kazakhstan|Asia/Aqtobe||AKX:Aktobe
Kota Kinabalu|Sabah||Malaysia|Asia/Kuching||BKI:Kota Kinabalu
Mangaluru|Karnataka|KA|India|Asia/Kolkata|Mangalore|IXE:Mangaluru
Santa Marta|Magdalena||Colombia|America/Bogota
Karagandy|Karaganda||Kazakhstan|Asia/Almaty||KGF:Sary-Arka
Liverpool|England||UK|Europe/London||LPL:Liverpool John Lennon
Cheboksary|Chuvashia||Russia|Europe/Moscow
Montería|Córdoba||Colombia|America/Bogota
Valledupar|Cesar||Colombia|America/Bogota
Ajman|Ajman||UAE|Asia/Dubai
Port Sudan|Red Sea||Sudan|Africa/Khartoum||PZU:Port Sudan New
Toluca|México||Mexico|America/Mexico_City||TLC:Adolfo López Mateos
Jeju|Jeju-do||South Korea|Asia/Seoul||CJU:Jeju
Gdańsk|Pomerania||Poland|Europe/Warsaw||GDN:Gdańsk Lech Wałęsa
Miami|Florida|FL|US|America/New_York||MIA:Miami
Omaha|Nebraska|NE|US|America/Chicago||OMA:Eppley Airfield
Jijiga|Somali||Ethiopia|Africa/Addis_Ababa||JIJ:Gerad Wilwal
Tula|Tula||Russia|Europe/Moscow
Najaf|An Najaf||Iraq|Asia/Baghdad||NJF:Al Najaf
Raleigh|North Carolina|NC|US|America/New_York||RDU:Raleigh-Durham
Bristol|England||UK|Europe/London||BRS:Bristol
East London|Eastern Cape||South Africa|Africa/Johannesburg||ELS:King Phalo
Yazd|Yazd||Iran|Asia/Tehran
Hargeysa|Woqooyi Galbeed||Somalia|Africa/Mogadishu||HGA:Egal
Oita|Oita||Japan|Asia/Tokyo
Eldoret|Uasin Gishu||Kenya|Africa/Nairobi||EDL:Eldoret
Kansas City|Missouri|MO|US|America/Chicago||MCI:Kansas City
Kaliningrad|Kaliningrad||Russia|Europe/Kaliningrad||KGD:Khrabrovo
Skopje|Grad Skopje||North Macedonia|Europe/Skopje||SKP:Skopje
Kupang|East Nusa Tenggara||Indonesia|Asia/Makassar
The Hague|South Holland||Netherlands|Europe/Amsterdam|Den Haag
Long Beach|California|CA|US|America/Los_Angeles||LGB:Long Beach
Iloilo|Western Visayas||Philippines|Asia/Manila||ILO:Iloilo
Murcia|Murcia||Spain|Europe/Madrid||RMU:Region of Murcia
Halifax|Nova Scotia|NS|Canada|America/Halifax||YHZ:Halifax Stanfield
Morogoro|Morogoro||Tanzania|Africa/Dar_es_Salaam
Kenitra|Rabat-Salé-Kénitra||Morocco|Africa/Casablanca
Mykolayiv|Mykolayiv Oblast||Ukraine|Europe/Kiev
Pereira|Risaralda||Colombia|America/Bogota
Kanazawa|Ishikawa||Japan|Asia/Tokyo||KMQ:Komatsu JASDF Komatsu Air Base
Maracay|Aragua||Venezuela|America/Caracas
Tamale|Northern||Ghana|Africa/Accra||TML:Yakubu Tali
Huangshan|Anhui||China|Asia/Shanghai||TXN:Huangshan Tunxi
Hamah|Hama||Syria|Asia/Damascus
Yola|Adamawa||Nigeria|Africa/Lagos
Rạch Giá|||Vietnam|Asia/Ho_Chi_Minh
Manado|North Sulawesi||Indonesia|Asia/Makassar||MDC:Sam Ratulangi
Santo Domingo de los Colorados|Santo Domingo de los Tsáchilas||Ecuador|America/Guayaquil
Tartus|Tartus||Syria|Asia/Damascus
Mek'ele|Tigray||Ethiopia|Africa/Addis_Ababa
Colorado Springs|Colorado|CO|US|America/Denver||COS:Colorado Springs
Huancayo|Junin||Peru|America/Lima
Al Hillah|Babil||Iraq|Asia/Baghdad
Mbandaka|Équateur||DR Congo|Africa/Kinshasa
Malanje|Malanje||Angola|Africa/Luanda
Bacolod|Western Visayas||Philippines|Asia/Manila||BCD:Bacolod-Silay
Batman|Batman||Turkey|Europe/Istanbul
Bắc Giang|||Vietnam|Asia/Bangkok
Juba|Central Equatoria||South Sudan|Africa/Juba||JUB:Juba
Şanlıurfa|Şanlıurfa||Turkey|Europe/Istanbul||GNY:Şanlıurfa GAP
Kursk|Kursk||Russia|Europe/Moscow
Nam Định|||Vietnam|Asia/Bangkok
Constantine|Constantine||Algeria|Africa/Algiers||CZL:Mohamed Boudiaf
Elazığ|Elazığ||Turkey|Europe/Istanbul
Zhangjiajie|Hunan||China|Asia/Shanghai||DYG:Zhangjiajie Hehua
Mataram|West Nusa Tenggara||Indonesia|Asia/Makassar||LOP:Lombok
Korhogo|Savanes||Ivory Coast|Africa/Abidjan
Bissau|Bissau||Guinea-Bissau|Africa/Bissau||OXB:Osvaldo Vieira
Mawlamyine|Mon||Myanmar|Asia/Yangon
Palma|Balearic Islands||Spain|Europe/Madrid||PMI:Palma de Mallorca
Uyo|Akwa Ibom||Nigeria|Africa/Lagos
Ado-Ekiti|Ekiti||Nigeria|Africa/Lagos
Manizales|Caldas||Colombia|America/Bogota
Buôn Ma Thuột|||Vietnam|Asia/Ho_Chi_Minh
Stavropol|Stavropol' Kray||Russia|Europe/Moscow
Tel Aviv|Tel Aviv||Israel|Asia/Jerusalem||TLV:Ben Gurion
Goma|Nord Kivu||DR Congo|Africa/Lubumbashi||GOM:Goma
Zagazig|Sharqia||Egypt|Africa/Cairo
Vinnytsia|Vinnytsya Oblast||Ukraine|Europe/Kiev
Ismailia|Ismailia||Egypt|Africa/Cairo
Cusco|Cusco||Peru|America/Lima||CUZ:Alejandro Velasco Astete
Veracruz|Veracruz||Mexico|America/Mexico_City||VER:General Heriberto Jara
Bryansk|Bryansk Oblast||Russia|Europe/Moscow
Sumgayit|Sumqayit||Azerbaijan|Asia/Baku
Kuala Terengganu|Terengganu||Malaysia|Asia/Kuala_Lumpur
Matadi|Bas-Congo||DR Congo|Africa/Kinshasa
Minna|Niger||Nigeria|Africa/Lagos
Xalapa|Veracruz||Mexico|America/Mexico_City
Bratislava|Bratislava||Slovakia|Europe/Bratislava||BTS:M. R. Štefánik
Al Hasakah|Al-Hasakah||Syria|Asia/Damascus
Luxor|Luxor||Egypt|Africa/Cairo||LXR:Luxor
Awasa|||Ethiopia|Africa/Addis_Ababa||AWA:Hawassa
Chimoio|Manica||Mozambique|Africa/Maputo
Daloa|Sassandra-Marahoué||Ivory Coast|Africa/Abidjan
Bamenda|North-West||Cameroon|Africa/Douala
Tver|Tver' Oblast||Russia|Europe/Moscow
Thái Nguyên|||Vietnam|Asia/Bangkok
Boa Vista|Roraima|RR|Brazil|America/Boa_Vista
Rio Branco|Acre|AC|Brazil|America/Rio_Branco||RBR:Rio Branco-Plácido de Castro
Oakland|California|CA|US|America/Los_Angeles||OAK:Oakland San Francisco Bay
Christchurch|Canterbury||New Zealand|Pacific/Auckland||CHC:Christchurch
Takamatsu|Kagawa||Japan|Asia/Tokyo||TAK:Takamatsu
Tirana|Tirana||Albania|Europe/Tirane||TIA:Tirana Mother Teresa
San Juan|San Juan||Puerto Rico|America/Puerto_Rico||SJU:Luis Munoz Marin
Alor Setar|Kedah||Malaysia|Asia/Kuala_Lumpur
Toyama|Toyama||Japan|Asia/Tokyo
Tétouan|Tanger-Tetouan-Al Hoceima||Morocco|Africa/Casablanca||TTU:Sania Ramel
Zurich|Zurich||Switzerland|Europe/Zurich||ZRH:Zürich
Việt Trì|||Vietnam|Asia/Bangkok
Tampa|Florida|FL|US|America/New_York||TPA:Tampa
Magnitogorsk|Chelyabinsk||Russia|Asia/Yekaterinburg||MQF:Magnitogorsk
Tulsa|Oklahoma|OK|US|America/Chicago||TUL:Tulsa
Ciudad Bolívar|Bolívar||Venezuela|America/Caracas
Minneapolis|Minnesota|MN|US|America/Chicago||MSP:Minneapolis–Saint Paul Wold–Chamberlain Field
Jayapura|Papua||Indonesia|Asia/Jayapura||DJJ:Dortheys Hiyo Eluay
Ardabil|Ardabil||Iran|Asia/Tehran
Gaza|Gaza Strip||Palestine|Asia/Gaza
Nagasaki|Nagasaki||Japan|Asia/Tokyo||NGS:Nagasaki
Panama City|Panamá||Panama|America/Panama||PTY:Tocumen
Ivanovo|Ivanovo||Russia|Europe/Moscow
Cumaná|Sucre||Venezuela|America/Caracas
Kuching|Sarawak||Malaysia|Asia/Kuching||KCH:Kuching
Gifu|Gifu||Japan|Asia/Tokyo
Kassala|Kassala||Sudan|Africa/Khartoum
Miyazaki|Miyazaki||Japan|Asia/Tokyo||KMI:Miyazaki
Antofagasta|Antofagasta||Chile|America/Santiago||ANF:Andrés Sabella Gálvez
Agartala|Tripura|TR|India|Asia/Kolkata
Bunia|Ituri||DR Congo|Africa/Lubumbashi
Antakya|Hatay||Turkey|Europe/Istanbul
Sunshine Coast|Queensland|QLD|Australia|Australia/Brisbane||MCY:Sunshine Coast
Kisumu|Kisumu||Kenya|Africa/Nairobi||KIS:Kisumu
Luhansk|Luhansk||Ukraine|Europe/Kiev
Bengkulu|Bengkulu||Indonesia|Asia/Jakarta
Barinas|Barinas||Venezuela|America/Caracas
Szczecin|West Pomerania||Poland|Europe/Warsaw||SZZ:Solidarity Szczecin–Goleniów
Bologna|Emilia-Romagna||Italy|Europe/Rome||BLQ:Bologna Guglielmo Marconi
Sejong|Sejong-si||South Korea|Asia/Seoul
Samsun|Samsun||Turkey|Europe/Istanbul
Tallinn|Harjumaa||Estonia|Europe/Tallinn||TLL:Lennart Meri Tallinn
Tanga|Tanga||Tanzania|Africa/Dar_es_Salaam
El Obeid|North Kordofan||Sudan|Africa/Khartoum
Saurimo|Lunda Sul||Angola|Africa/Luanda
Pasto|Nariño||Colombia|America/Bogota
Santa Fe|Santa Fe||Argentina|America/Argentina/Cordoba
San-Pédro|Bas-Sassandra||Ivory Coast|Africa/Abidjan
Makurdi|Benue||Nigeria|Africa/Lagos
Palu|Central Sulawesi||Indonesia|Asia/Makassar
Samut Prakan|Samut Prakan||Thailand|Asia/Bangkok
Ambato|Tungurahua||Ecuador|America/Guayaquil
Windhoek|Khomas||Namibia|Africa/Windhoek||WDH:Hosea Kutako
Kahramanmaraş|Kahramanmaraş||Turkey|Europe/Istanbul
Las Palmas|Canary Islands||Spain|Atlantic/Canary||LPA:Gran Canaria
Cotabato|Autonomous Region in Muslim Mindanao||Philippines|Asia/Manila
Wellington|Wellington||New Zealand|Pacific/Auckland||WLG:Wellington
Mazatlán|Sinaloa||Mexico|America/Mazatlan||MZT:General Rafael Buelna
Aswan|Aswan||Egypt|Africa/Cairo||ASW:Aswan
Brno|South Moravian||Czechia|Europe/Prague
Iaşi|Iaşi||Romania|Europe/Bucharest||IAS:Iaşi
Iquitos|Loreto||Peru|America/Lima||IQT:Coronel FAP Francisco Secada Vignetta
Utrecht|Utrecht||Netherlands|Europe/Amsterdam
Yogyakarta|Yogyakarta||Indonesia|Asia/Jakarta||YIA:Yogyakarta
Bafoussam|West||Cameroon|Africa/Douala
Thủ Dầu Một|||Vietnam|Asia/Ho_Chi_Minh
Seremban|Negeri Sembilan||Malaysia|Asia/Kuala_Lumpur
Nagano|Nagano||Japan|Asia/Tokyo
Cardiff|Wales||UK|Europe/London||CWL:Cardiff
Umuahia|Abia||Nigeria|Africa/Lagos
Uşak|Uşak||Turkey|Europe/Istanbul
Canberra|Australian Capital Territory|ACT|Australia|Australia/Sydney
Nara|Nara||Japan|Asia/Tokyo
Florence|Tuscany||Italy|Europe/Rome|Firenze|FLR:Florence Peretola
Cleveland|Ohio|OH|US|America/New_York||CLE:Cleveland Hopkins
Yenagoa|Bayelsa||Nigeria|Africa/Lagos
Al Qadarif|Al Qadarif||Sudan|Africa/Khartoum
Hrodna|Grodnenskaya||Belarus|Europe/Minsk
New Orleans|Louisiana|LA|US|America/Chicago||MSY:Louis Armstrong New Orleans
Malmö|Skåne||Sweden|Europe/Stockholm||MMX:Malmö Sturup
Maradi|Maradi||Niger|Africa/Niamey
Ulan-Ude|Buryatiya Republic||Russia|Asia/Irkutsk||UUD:Baikal
Maseru|Maseru||Lesotho|Africa/Maseru||MSU:Moshoeshoe I
Vitebsk|Vitebsk||Belarus|Europe/Minsk
Taraz|Zhambyl||Kazakhstan|Asia/Almaty||DMB:Taraz
Zanjan|Zanjan||Iran|Asia/Tehran
Neiva|Huila||Colombia|America/Bogota
Vladimir|Vladimir||Russia|Europe/Moscow
Tete|Tete||Mozambique|Africa/Maputo||TET:Tete
Wakayama|Wakayama||Japan|Asia/Tokyo
Misratah|Misratah||Libya|Africa/Tripoli
Cuíto|Bíe||Angola|Africa/Luanda
Kyzylorda|Qyzylorda||Kazakhstan|Asia/Qyzylorda||KZO:Korkyt Ata
Lhoka|Tibet||China|Asia/Shanghai||LXA:Lhasa Gonggar
Villahermosa|Tabasco||Mexico|America/Merida||VSA:Carlos Rovirosa Pérez
Mahilyow|Mogilev||Belarus|Europe/Minsk
Bandar Abbas|Hormozgan||Iran|Asia/Tehran||BND:Bandar Abbas
Ras Al Khaimah|Ras al Khaymah||UAE|Asia/Dubai||RKT:Ras Al Khaimah
Kendari|Southeast Sulawesi||Indonesia|Asia/Makassar
Honolulu|Hawaii|HI|US|Pacific/Honolulu||HNL:Daniel K. Inouye
Bahir Dar|Amhara||Ethiopia|Africa/Addis_Ababa
Quelimane|Zambézia||Mozambique|Africa/Maputo
Arkhangelsk|Arkhangelskaya||Russia|Europe/Moscow
Sikasso|Sikasso||Mali|Africa/Bamako
Sanandaj|Kordestan||Iran|Asia/Tehran
Chita|Transbaikal Territory||Russia|Asia/Chita||HTA:Chita-Kadala
Alicante|Valencia||Spain|Europe/Madrid||ALC:Alicante-Elche Miguel Hernández
Bimbo|Ombella-M'Poko||Central African Rep.|Africa/Bangui
Belfast|Northern Ireland||UK|Europe/London||BFS:Belfast
Camagüey|Camagüey||Cuba|America/Havana||CMW:Ignacio Agramonte
Bilbao|Basque Country||Spain|Europe/Madrid||BIO:Bilbao
Ambon|Maluku||Indonesia|Asia/Jayapura||AMQ:Pattimura
Brest|Brest||Belarus|Europe/Minsk||BQT:Brest
Corrientes|Corrientes||Argentina|America/Argentina/Cordoba
Belgorod|Belgorod Oblast||Russia|Europe/Moscow
Toamasina|Atsinanana||Madagascar|Indian/Antananarivo||TMM:Toamasina Ambalamanasy
Otsu|Shiga||Japan|Asia/Tokyo
Doha|Baladiyat ad Dawhah||Qatar|Asia/Qatar||DOH:Hamad
Dire Dawa|Dire Dawa||Ethiopia|Africa/Addis_Ababa||DIR:Aba Tenna Dejazmach Yilma
Annaba|Annaba||Algeria|Africa/Algiers||AAE:Annaba Rabah Bitat
Nice|Provence-Alpes-Côte d'Azur||France|Europe/Paris||NCE:Nice-Côte d'Azur
Dihok|Duhok||Iraq|Asia/Baghdad
Kaluga|Kaluga||Russia|Europe/Moscow
Cuernavaca|Morelos||Mexico|America/Mexico_City
Lublin|Lublin||Poland|Europe/Warsaw||LUZ:Lublin
San José|San José||Costa Rica|America/Costa_Rica||SJO:Juan Santamaría
Orlando|Florida|FL|US|America/New_York||MCO:Orlando,SFB:Orlando Sanford
Qazvin|Qazvin||Iran|Asia/Tehran
Tepic|Nayarit||Mexico|America/Mazatlan
Wad Medani|Al Jazirah||Sudan|Africa/Khartoum
Nukus|Karakalpakstan||Uzbekistan|Asia/Samarkand||NCU:Nukus
Maebashi|Gunma||Japan|Asia/Tokyo
Ciudad Victoria|Tamaulipas||Mexico|America/Monterrey
Kochi|Kochi||Japan|Asia/Tokyo||KCZ:Kochi Ryoma
Blida|Blida||Algeria|Africa/Algiers
Ganja|Gǝncǝ||Azerbaijan|Asia/Baku||GNJ:Ganja
Bydgoszcz|Kujawsko-Pomorskie||Poland|Europe/Warsaw
Smolensk|Smolensk||Russia|Europe/Moscow
Oral|Batys Qazaqstan||Kazakhstan|Asia/Oral||URA:Manshuk Mametova
Khorramabad|Lorestan Province||Iran|Asia/Tehran
Plovdiv|Plovdiv||Bulgaria|Europe/Sofia||PDV:Plovdiv
Wonsan|Kangwon-do||North Korea|Asia/Pyongyang
Pavlodar|Pavlodar Region||Kazakhstan|Asia/Almaty||PWQ:Pavlodar
Sochi|Krasnodarskiy||Russia|Europe/Moscow||AER:Sochi
Aksaray|Aksaray||Turkey|Europe/Istanbul
Chipata|Eastern||Zambia|Africa/Lusaka
Chongjin|Hamgyong-bukto||North Korea|Asia/Pyongyang
Pucallpa|Ucayali||Peru|America/Lima||PCL:Cap FAP David Abenzur Rengifo
Nantes|Pays de la Loire||France|Europe/Paris||NTE:Nantes Atlantique
Nottingham|England||UK|Europe/London||EMA:East Midlands
Al 'Amarah|Maysan||Iraq|Asia/Baghdad
Uíge|Uíge||Angola|Africa/Luanda
Osh|Osh||Kyrgyzstan|Asia/Bishkek||OSS:Osh
Portoviejo|Manabí||Ecuador|America/Guayaquil
Villavicencio|Meta||Colombia|America/Bogota
Holguín|Holguín||Cuba|America/Havana||HOG:Frank Pais
Ust-Kamenogorsk|East Kazakhstan||Kazakhstan|Asia/Almaty||UKK:Oskemen
Zinder|Zinder||Niger|Africa/Niamey
Saransk|Mordoviya Republic||Russia|Europe/Moscow||SKX:Saransk
Al Diwaniyah|Al Qadisiyah||Iraq|Asia/Baghdad
Varna|Varna||Bulgaria|Europe/Sofia||VAR:Varna
Palangkaraya|Central Kalimantan||Indonesia|Asia/Pontianak
Damanhur|Beheira||Egypt|Africa/Cairo
Popayán|Cauca||Colombia|America/Bogota
Geita|Geita||Tanzania|Africa/Dar_es_Salaam
Constanţa|Constanța||Romania|Europe/Bucharest||CND:Mihail Kogălniceanu
New Delhi|Delhi||India|Asia/Kolkata||DEL:Indira Gandhi
Thessaloniki|Central Macedonia||Greece|Europe/Athens||SKG:Thessaloniki Macedonia
Naha|Okinawa||Japan|Asia/Tokyo||OKA:Naha
Bari|Apulia||Italy|Europe/Rome||BRI:Bari Karol Wojtyła
Al-Kut|Wasit||Iraq|Asia/Baghdad
Maroua|Far North||Cameroon|Africa/Douala
Denizli|Denizli||Turkey|Europe/Istanbul
Ikeja|Lagos||Nigeria|Africa/Lagos
Vitória|Espírito Santo|ES|Brazil|America/Sao_Paulo||VIX:Eurico de Aguiar Salles
Vologda|Vologda||Russia|Europe/Moscow
Catania|Sicily||Italy|Europe/Rome||CTA:Catania-Fontanarossa
Cincinnati|Ohio|OH|US|America/New_York||CVG:Cincinnati Northern Kentucky
Santa Ana|California|CA|US|America/Los_Angeles||SNA:John Wayne Orange County
Sariwon|Hwanghae-bukto||North Korea|Asia/Pyongyang
Butuan|Caraga||Philippines|Asia/Manila
Kurgan|Kurgan Oblast||Russia|Asia/Yekaterinburg
Tabora|Tabora||Tanzania|Africa/Dar_es_Salaam
Münster|North Rhine-Westphalia||Germany|Europe/Berlin||FMO:Münster Osnabrück
Akita|Akita||Japan|Asia/Tokyo
Hisar|Haryana|HR|India|Asia/Kolkata||HSS:Maharaja Agrasen
Palmas|Tocantins|TO|Brazil|America/Araguaina
Vladikavkaz|North Ossetia||Russia|Europe/Moscow
Port-de-Paix|Nord-Ouest||Haiti|America/Port-au-Prince
Damietta|Damietta||Egypt|Africa/Cairo
Posadas|Misiones||Argentina|America/Argentina/Cordoba
Pittsburgh|Pennsylvania|PA|US|America/New_York||PIT:Pittsburgh
Armenia|Quindío||Colombia|America/Bogota
Sumbawanga|Rukwa||Tanzania|Africa/Dar_es_Salaam
Orël|Orel Oblast||Russia|Europe/Moscow
Graz|Styria||Austria|Europe/Vienna||GRZ:Graz
Saint Paul|Minnesota|MN|US|America/Chicago
Ciudad del Este|Alto Paraná||Paraguay|America/Asuncion||AGT:Guaraní
Solwezi|North-Western||Zambia|Africa/Lusaka
Valladolid|Castille and León||Spain|Europe/Madrid
Surgut|Khanty-Mansia||Russia|Asia/Yekaterinburg||SGC:Surgut
Newcastle upon Tyne|England||UK|Europe/London||NCL:Newcastle
Mérida|Mérida||Venezuela|America/Caracas
Winejok|Northern Bahr al Ghazal||South Sudan|Africa/Juba
Fergana|Fergana||Uzbekistan|Asia/Tashkent
Kaolack|Kaolack||Senegal|Africa/Dakar
Aomori|Aomori||Japan|Asia/Tokyo||AOJ:Aomori
Foz do Iguaçu|Paraná|PR|Brazil|America/Sao_Paulo||IGU:Cataratas
Grozny|Chechnya||Russia|Europe/Moscow||GRV:Akhmat Kadyrov Grozny
Białystok|Podlasie||Poland|Europe/Warsaw
Murmansk|Murmansk||Russia|Europe/Moscow||MMK:Emperor Nicholas II Murmansk
Tirupati|Andhra Pradesh|AP|India|Asia/Kolkata||TIR:Tirupati
Lincoln|Nebraska|NE|US|America/Chicago
Phu Quoc|||Vietnam|Asia/Ho_Chi_Minh||PQC:Phú Quốc
Fukushima|Fukushima||Japan|Asia/Tokyo
Bergen|Vestland||Norway|Europe/Oslo||BGO:Bergen Flesland
Noida|Uttar Pradesh|UP|India|Asia/Kolkata||DXN:Noida
Tambov|Tambov||Russia|Europe/Moscow
Aizawl|Mizoram|MZ|India|Asia/Kolkata
Banjarbaru|South Kalimantan||Indonesia|Asia/Makassar||BDJ:Syamsudin Noor
Al Hufuf|Eastern Province||Saudi Arabia|Asia/Riyadh||HOF:Al-Ahsa
Gandhinagar|Gujarat|GJ|India|Asia/Kolkata
Semey|||Kazakhstan|Asia/Almaty||PLX:Semei
Adıyaman|Adıyaman||Turkey|Europe/Istanbul
Resistencia|Chaco||Argentina|America/Argentina/Cordoba||RES:Resistencia
Morioka|Iwate||Japan|Asia/Tokyo
Atyrau|Atyrau||Kazakhstan|Asia/Atyrau||GUW:Atyrau
San Cristóbal|Táchira||Venezuela|America/Caracas
Victoria|British Columbia|BC|Canada|America/Vancouver||YYJ:Victoria
Anchorage|Alaska|AK|US|America/Anchorage||ANC:Ted Stevens Anchorage
Batna|Batna||Algeria|Africa/Algiers||BLJ:Batna Mostefa Ben Boulaid
Kaunas|Kaunas||Lithuania|Europe/Vilnius||KUN:Kaunas
Machala|El Oro||Ecuador|America/Guayaquil
Wiesbaden|Hesse||Germany|Europe/Berlin
Kabwe|Central||Zambia|Africa/Lusaka
Sinuiju|P'yongan-bukto||North Korea|Asia/Pyongyang
Bắc Ninh|||Vietnam|Asia/Bangkok
Katowice|Silesia||Poland|Europe/Warsaw||KTW:Katowice Wojciech Korfanty
Adapazarı|Sakarya||Turkey|Europe/Istanbul
Cluj-Napoca|Cluj||Romania|Europe/Bucharest||CLJ:Avram Iancu Cluj
Songea|Ruvuma||Tanzania|Africa/Dar_es_Salaam
Tacna|Tacna||Peru|America/Lima
Long Xuyên|||Vietnam|Asia/Ho_Chi_Minh
Greensboro|North Carolina|NC|US|America/New_York||GSO:Piedmont Triad
Haifa|Haifa||Israel|Asia/Jerusalem
Aarhus|Central Jutland||Denmark|Europe/Copenhagen||AAR:Aarhus
Chuncheon|Gangwon-do||South Korea|Asia/Seoul
Karlsruhe|Baden-Württemberg||Germany|Europe/Berlin||FKB:Karlsruhe Baden-Baden
Port Moresby|National Capital||Papua New Guinea|Pacific/Port_Moresby||POM:Port Moresby Jacksons
Minya|Minya||Egypt|Africa/Cairo
Chernihiv|Chernihiv||Ukraine|Europe/Kiev
Valparaíso|Valparaíso||Chile|America/Santiago
Ica|Ica||Peru|America/Lima
Newark|New Jersey|NJ|US|America/New_York||EWR:Newark Liberty
Lichinga|Niassa||Mozambique|Africa/Maputo
Sfax|Şafāqis||Tunisia|Africa/Tunis
Madison|Wisconsin|WI|US|America/Chicago
Bukhara|Bukhara||Uzbekistan|Asia/Samarkand||BHK:Bukhara
Ostrava|Moravskoslezský||Czechia|Europe/Prague||OSR:Leoš Janáček Ostrava
St. Louis|Missouri|MO|US|America/Chicago||STL:St. Louis Lambert
Poltava|Poltava Oblast||Ukraine|Europe/Kiev
Petrozavodsk|Karelia||Russia|Europe/Moscow
Quảng Ngãi|||Vietnam|Asia/Ho_Chi_Minh
Qarshi|Qashqadaryo||Uzbekistan|Asia/Samarkand
Sincelejo|Sucre||Colombia|America/Bogota
Kostroma|Kostroma Oblast||Russia|Europe/Moscow
Imphal|Manipur|MN|India|Asia/Kolkata||IMF:Bir Tikendrajit
Gagnoa|Gôh-Djiboua||Ivory Coast|Africa/Abidjan
Hakodate|Hokkaido||Japan|Asia/Tokyo||HKD:Hakodate
Yamoussoukro|Lacs||Ivory Coast|Africa/Abidjan
Strasbourg|Grand Est||France|Europe/Paris||SXB:Strasbourg
Tsu|Mie||Japan|Asia/Tokyo
Khmelnytskyi|Khmelnytskyy Oblast||Ukraine|Europe/Kiev
Loja|Loja||Ecuador|America/Guayaquil
Luena|Moxico||Angola|Africa/Luanda
Bani Suwayf|Beni Suweif||Egypt|Africa/Cairo
Guantánamo|Guantánamo||Cuba|America/Havana
Baguio|Cordillera||Philippines|Asia/Manila
Ar Rayyan|Baladiyat ar Rayyan||Qatar|Asia/Qatar
Polokwane|Limpopo||South Africa|Africa/Johannesburg||PTG:Polokwane
Ljubljana|Ljubljana||Slovenia|Europe/Ljubljana||LJU:Ljubljana Jože Pučnik
Jalalabad|Nangarhar||Afghanistan|Asia/Kabul
Deir ez-Zor|Deir ez-Zor||Syria|Asia/Damascus
Mỹ Tho|||Vietnam|Asia/Ho_Chi_Minh
Mito|Ibaraki||Japan|Asia/Tokyo
Hạ Long|||Vietnam|Asia/Bangkok
Cherkasy|Cherkasy Oblast||Ukraine|Europe/Kiev
Çorum|Çorum||Turkey|Europe/Istanbul
Yoshkar-Ola|Mariy-El Republic||Russia|Europe/Moscow
Banda Aceh|Aceh||Indonesia|Asia/Jakarta||BTJ:Sultan Iskandar Muda
Shibin al Kawm|Monufia||Egypt|Africa/Cairo
Tokushima|Tokushima||Japan|Asia/Tokyo||TKS:Tokushima Awaodori JMSDF Tokushima Air Base
Sohag|Sohag||Egypt|Africa/Cairo||HMB:Suhaj
Hà Tĩnh|||Vietnam|Asia/Bangkok
Saskatoon|Saskatchewan|SK|Canada|America/Regina||YXE:Saskatoon John G. Diefenbaker
Djelfa|Djelfa||Algeria|Africa/Algiers
Kibaha|Pwani||Tanzania|Africa/Dar_es_Salaam
Bordeaux|Nouvelle-Aquitaine||France|Europe/Paris||BOD:Bordeaux–Mérignac
El Daein|Eastern Darfur||Sudan|Africa/Khartoum
Porto-Novo|Ouémé||Benin|Africa/Porto-Novo
Chernivtsi|Chernivtsi Oblast||Ukraine|Europe/Kiev
Reno|Nevada|NV|US|America/Los_Angeles||RNO:Reno Tahoe
Riobamba|Chimborazo||Ecuador|America/Guayaquil
Sivas|Sivas||Turkey|Europe/Istanbul
Fukui|Fukui||Japan|Asia/Tokyo
Zhytomyr|Zhytomyr||Ukraine|Europe/Kiev
Antsirabe|Vakinankaratra||Madagascar|Indian/Antananarivo
Yei|Central Equatoria||South Sudan|Africa/Juba
Tampere|Pirkanmaa||Finland|Europe/Helsinki||TMP:Tampere-Pirkkala
Mahajanga|Boeny||Madagascar|Indian/Antananarivo||MJN:Amborovy
Skardu|Gilgit-Baltistan||Pakistan|Asia/Karachi||KDU:Skardu
Buffalo|New York|NY|US|America/New_York||BUF:Buffalo Niagara
Verona|Veneto||Italy|Europe/Rome||VRN:Verona Villafranca Valerio Catullo
Ðà Lạt|||Vietnam|Asia/Ho_Chi_Minh
San Salvador de Jujuy|Jujuy||Argentina|America/Argentina/Jujuy||JUJ:Gobernador Horacio Guzman
Vitoria-Gasteiz|Basque Country||Spain|Europe/Madrid
St. Petersburg|Florida|FL|US|America/New_York||PIE:St. Petersburg Clearwater
Pachuca|Hidalgo||Mexico|America/Mexico_City
Sumy|Sumy||Ukraine|Europe/Kiev
Parakou|Borgou||Benin|Africa/Porto-Novo
Isiro|Haut-Uele||DR Congo|Africa/Lubumbashi
Sari|Mazandaran||Iran|Asia/Tehran
Kenema|Eastern Province||Sierra Leone|Africa/Freetown
Oaxaca|Oaxaca||Mexico|America/Mexico_City||OAX:Xoxocotlán
Mossamedes|Namibe||Angola|Africa/Luanda
Hobart|Tasmania|TAS|Australia|Australia/Hobart||HBA:Hobart
Mueang Nonthaburi|Nonthaburi||Thailand|Asia/Bangkok
Saint-Louis|Saint-Louis||Senegal|Africa/Dakar
Braşov|Braşov||Romania|Europe/Bucharest||GHV:Brașov-Ghimbav
Qina|Qena||Egypt|Africa/Cairo
Porto|Porto||Portugal|Europe/Lisbon||OPO:Francisco de Sá Carneiro
Kiel|Schleswig-Holstein||Germany|Europe/Berlin
El Fasher|Northern Darfur||Sudan|Africa/Khartoum
Los Teques|Miranda||Venezuela|America/Caracas
Santiago del Estero|Santiago del Estero||Argentina|America/Argentina/Cordoba
Setif|Setif||Algeria|Africa/Algiers
Afyonkarahisar|Afyonkarahisar||Turkey|Europe/Istanbul
San Fernando|Central Luzon||Philippines|Asia/Manila
Menongue|||Angola|Africa/Luanda
Timişoara|Timiş||Romania|Europe/Bucharest||TSR:Timișoara Traian Vuia
Santa Clara|Villa Clara||Cuba|America/Havana||SNU:Abel Santamaria
La Paz|Baja California Sur||Mexico|America/Mazatlan
Singa|Sinnar||Sudan|Africa/Khartoum
Niš|Central Serbia||Serbia|Europe/Belgrade||INI:Niš Constantine the Great
Mzuzu|Northern Region||Malawi|Africa/Blantyre
Yamagata|Yamagata||Japan|Asia/Tokyo
Montpellier|Occitanie||France|Europe/Paris||MPL:Montpellier-Méditerranée
Paraná|Entre Rios||Argentina|America/Argentina/Cordoba
San Miguel|San Miguel||El Salvador|America/El_Salvador
Coro|Falcón||Venezuela|America/Caracas
Gaborone|Gaborone||Botswana|Africa/Gaborone||GBE:Sir Seretse Khama
Puerto Montt|Los Lagos Region||Chile|America/Santiago||PMC:El Tepual
Juliaca|Puno||Peru|America/Lima||JUL:Inca Manco Capac
Syktyvkar|Komi||Russia|Europe/Moscow
Gorgan|Golestan||Iran|Asia/Tehran
Nizhnevartovsk|Khanty-Mansia||Russia|Asia/Yekaterinburg||NJC:Nizhnevartovsk
Groningen|Groningen||Netherlands|Europe/Amsterdam||GRQ:Groningen Eelde
Bago|Bago||Myanmar|Asia/Yangon
Magdeburg|Saxony-Anhalt||Germany|Europe/Berlin
Trabzon|Trabzon||Turkey|Europe/Istanbul
Manisa|Manisa||Turkey|Europe/Istanbul
Rivne|Rivne||Ukraine|Europe/Kiev
Man|Montagnes||Ivory Coast|Africa/Abidjan
Arica|Arica y Parinacota||Chile|America/Santiago
Hải Dương|||Vietnam|Asia/Bangkok
Nalchik|Kabardino-Balkariya Republic||Russia|Europe/Moscow
Lille|Hauts-de-France||France|Europe/Paris||LIL:Lille
Ngaoundéré|Adamaoua||Cameroon|Africa/Douala
Ivano-Frankivsk|Ivano-Frankivsk Oblast||Ukraine|Europe/Kiev
Balıkesir|Balıkesir||Turkey|Europe/Istanbul
Temuco|Araucanía||Chile|America/Santiago||ZCO:La Araucanía
Norfolk|Virginia|VA|US|America/New_York||ORF:Norfolk
Pathein|Ayeyarwady||Myanmar|Asia/Yangon
Sylhet|Sylhet||Bangladesh|Asia/Dhaka||ZYL:Osmany
Podgorica|Podgorica||Montenegro|Europe/Podgorica||TGD:Podgorica Podgorica Golubovci Airbase
Eindhoven|North Brabant||Netherlands|Europe/Amsterdam||EIN:Eindhoven
Boise|Idaho|ID|US|America/Boise||BOI:Boise Air Terminal Gowen Field
Yakutsk|Sakha||Russia|Asia/Yakutsk||YKS:Platon Oyunsky Yakutsk
Thành Phố Bà Rịa|||Vietnam|Asia/Ho_Chi_Minh
Georgetown|Demerara-Mahaica||Guyana|America/Guyana||GEO:Cheddi Jagan
Kismayo|Lower Juba||Somalia|Africa/Mogadishu
Kindu|Maniema||DR Congo|Africa/Lubumbashi
Craiova|Dolj||Romania|Europe/Bucharest||CRA:Craiova
Bo|Southern Province||Sierra Leone|Africa/Freetown
Saga|Saga||Japan|Asia/Tokyo||HSG:Kyushu Saga
Pemba|Cabo Delgado||Mozambique|Africa/Maputo
Singida|Singida||Tanzania|Africa/Dar_es_Salaam
Kigoma|Kigoma||Tanzania|Africa/Dar_es_Salaam
Jiayuguan|Gansu||China|Asia/Shanghai||JGN:Jiayuguan
Abadan|Khuzestan||Iran|Asia/Tehran||ABD:Abadan Ayatollah Jami
Neuquén|Neuquen||Argentina|America/Argentina/Salta||NQN:Presidente Perón
Turkmenabat|Lebap||Turkmenistan|Asia/Ashgabat||CRZ:Türkmenabat
Marka|Lower Shabeelle||Somalia|Africa/Mogadishu
Windsor|Ontario|ON|Canada|America/Toronto||YQG:Windsor
Spokane|Washington|WA|US|America/Los_Angeles||GEG:Spokane
Tripoli|Liban-Nord||Lebanon|Asia/Beirut
Ordu|Ordu||Turkey|Europe/Istanbul
San Fernando de Apure|Apure||Venezuela|America/Caracas
Phan Thiết|||Vietnam|Asia/Ho_Chi_Minh
Nassau|New Providence||Bahamas|America/Nassau||NAS:Lynden Pindling
Rennes|Brittany||France|Europe/Paris
Baton Rouge|Louisiana|LA|US|America/Chicago
Turkistan|South Kazakhstan||Kazakhstan|Asia/Almaty||HSA:Hazrat Sultan
Gusau|Zamfara||Nigeria|Africa/Lagos
Richmond|Virginia|VA|US|America/New_York||RIC:Richmond
Nzérékoré|Nzerekore||Guinea|Africa/Conakry
Regina|Saskatchewan|SK|Canada|America/Regina
Cà Mau|||Vietnam|Asia/Ho_Chi_Minh
Pangkalpinang|Bangka–Belitung Islands||Indonesia|Asia/Jakarta
Ternopil|Ternopil Oblast||Ukraine|Europe/Kiev
Mymensingh|Mymensingh Division||Bangladesh|Asia/Dhaka
Blagoveshchensk|Amur Oblast||Russia|Asia/Yakutsk
Košice|Košický kraj||Slovakia|Europe/Bratislava
Sucre|Chuquisaca||Bolivia|America/La_Paz||SRE:Alcantarí
Mutare|Manicaland||Zimbabwe|Africa/Harare
Puerto Vallarta|Jalisco||Mexico|America/Mexico_City||PVR:Puerto Vallarta
Cork|Munster||Ireland|Europe/Dublin||ORK:Cork
Paramaribo|Paramaribo||Suriname|America/Paramaribo||PBM:Johan Adolf Pengel
Concepción|Biobío||Chile|America/Santiago||CCP:Carriel Sur
Ramadi|Al Anbar||Iraq|Asia/Baghdad
Mainz|Rheinland-Pfalz||Germany|Europe/Berlin
Velikiy Novgorod|Novgorod Oblast||Russia|Europe/Moscow
Puerto Princesa|Mimaropa||Philippines|Asia/Manila||PPS:Puerto Princesa PAF Antonio Bautista Air Base
Haeju|Hwanghae-namdo||North Korea|Asia/Pyongyang
Formosa|Formosa||Argentina|America/Argentina/Cordoba
La Ceiba|Atlántida||Honduras|America/Tegucigalpa
Moshi|Kilimanjaro||Tanzania|Africa/Dar_es_Salaam
Sousse|Sūsah||Tunisia|Africa/Tunis
Sóc Trăng|||Vietnam|Asia/Ho_Chi_Minh
Kankan|Kankan||Guinea|Africa/Conakry
Mbarara|Western Region||Uganda|Africa/Kampala
Olongapo|Central Luzon||Philippines|Asia/Manila||SFS:Subic Bay Naval Air Station Cubi Point
Ibarra|Imbabura||Ecuador|America/Guayaquil
Banja Luka|Srpska||Bosnia|Europe/Sarajevo||BNX:Banja Luka
Campeche|Campeche||Mexico|America/Merida
Oviedo|Asturias||Spain|Europe/Madrid||OVD:Asturias
Kropyvnytskyi|Kirovohrad Oblast||Ukraine|Europe/Kiev
Chon Buri|Chon Buri||Thailand|Asia/Bangkok
Erfurt|Thuringia||Germany|Europe/Berlin||ERF:Erfurt-Weimar
Esmeraldas|Esmeraldas||Ecuador|America/Guayaquil||ESM:Carlos Concha Torres
San Pedro de Macorís|San Pedro de Macorís||Dominican Republic|America/Santo_Domingo
Galaţi|Galaţi||Romania|Europe/Bucharest
Gilgit|Gilgit-Baltistan||Pakistan|Asia/Karachi
Trondheim|Trøndelag||Norway|Europe/Oslo||TRD:Trondheim Værnes
Porlamar|Nueva Esparta||Venezuela|America/Caracas||PMV:Del Caribe Santiago Mariño
San Bernardino|California|CA|US|America/Los_Angeles||SBD:San Bernardino
Oulu|North Ostrobothnia||Finland|Europe/Helsinki||OUL:Oulu
Lutsk|Volyn||Ukraine|Europe/Kiev
Salt Lake City|Utah|UT|US|America/Denver||SLC:Salt Lake City
Novi Sad|Vojvodina||Serbia|Europe/Belgrade
Tân An|||Vietnam|Asia/Ho_Chi_Minh
Ziguinchor|Ziguinchor||Senegal|Africa/Dakar
Kulob|Khatlon||Tajikistan|Asia/Dushanbe||TJU:Kulob
Des Moines|Iowa|IA|US|America/Chicago||DSM:Des Moines
Târgu Mureş|Mureş||Romania|Europe/Bucharest
Rancagua|O'Higgins Region||Chile|America/Santiago
Cape Coast|Central||Ghana|Africa/Accra
Cobán|Alta Verapaz||Guatemala|America/Guatemala
Cao Lãnh|||Vietnam|Asia/Ho_Chi_Minh
Santa Cruz de Tenerife|Canary Islands||Spain|Atlantic/Canary||TFN:Tenerife Norte-Ciudad de La Laguna,TFS:Tenerife Sur
Lijiang|Yunnan||China|Asia/Shanghai||LJG:Lijiang Sanyi
Hailar|Inner Mongolia||China|Asia/Shanghai||HLD:Hulunbuir Hailar
Abha|Asir Region||Saudi Arabia|Asia/Riyadh||AHB:Abha
Burgas|Burgas||Bulgaria|Europe/Sofia||BOJ:Burgas
Pskov|Pskov Oblast||Russia|Europe/Moscow
Beni Mellal|Béni Mellal-Khénifra||Morocco|Africa/Casablanca||BEM:Beni Mellal
Sidi Bel Abbes|Sidi Bel Abbes||Algeria|Africa/Algiers
Kostanay|Qostanay||Kazakhstan|Asia/Qostanay||KSN:Kostanay
Rochester|New York|NY|US|America/New_York||ROC:Frederick Douglass Greater Rochester
Kanggye|Chagang-do||North Korea|Asia/Pyongyang
Oruro|Oruro||Bolivia|America/La_Paz||ORU:Juan Mendoza
La Romana|La Romana||Dominican Republic|America/Santo_Domingo||LRM:Casa De Campo
Pamplona|Navarre||Spain|Europe/Madrid
Gangneung|Gangwon-do||South Korea|Asia/Seoul||YNY:Yangyang
Phan Rang-Tháp Chàm|||Vietnam|Asia/Ho_Chi_Minh
Hurghada|Red Sea||Egypt|Africa/Cairo||HRG:Hurghada
Turku|Southwest Finland||Finland|Europe/Helsinki||TKU:Turku
Pagadian|Zamboanga Peninsula||Philippines|Asia/Manila
San Felipe|Yaracuy||Venezuela|America/Caracas
Sumbe|Kwanza Sul||Angola|Africa/Luanda
Ségou|Ségou||Mali|Africa/Bamako
Kon Tum|||Vietnam|Asia/Ho_Chi_Minh
Latacunga|Cotopaxi||Ecuador|America/Guayaquil
Jinghong|Yunnan||China|Asia/Shanghai||JHG:Xishuangbanna Gasa
Gorontalo|Gorontalo||Indonesia|Asia/Makassar
Linz|Upper Austria||Austria|Europe/Vienna||LNZ:Linz-Hörsching
Biskra|Biskra||Algeria|Africa/Algiers||BSK:Biskra - Mohamed Khider
Mpanda|Katavi||Tanzania|Africa/Dar_es_Salaam
Trieste|Friuli Venezia Giulia||Italy|Europe/Rome||TRS:Trieste
Las Tunas|Las Tunas||Cuba|America/Havana
Matsue|Shimane||Japan|Asia/Tokyo
Bayamón|Bayamón||Puerto Rico|America/Puerto_Rico
Fianarantsoa|Upper Matsiatra||Madagascar|Indian/Antananarivo
Osmaniye|Osmaniye||Turkey|Europe/Istanbul
Little Rock|Arkansas|AR|US|America/Chicago
Iringa|Iringa||Tanzania|Africa/Dar_es_Salaam
Debrecen|Hajdú-Bihar||Hungary|Europe/Budapest||DEB:Debrecen
Barishal|Barisal||Bangladesh|Asia/Dhaka
Al Khums|Al Marqab||Libya|Africa/Tripoli
Koronadal|Soccsksargen||Philippines|Asia/Manila
Geneva|Geneva||Switzerland|Europe/Zurich|Genève|GVA:Geneva
Tallahassee|Florida|FL|US|America/New_York
Cajamarca|Cajamarca||Peru|America/Lima
Dasoguz|Dasoguz||Turkmenistan|Asia/Ashgabat||TAZ:Dashoguz
Petropavl|North Kazakhstan||Kazakhstan|Asia/Almaty||PPK:Petropavl
Nicosia|Nicosia||Cyprus|Asia/Nicosia||ECN:Ercan
Kamina|Haut-Lomami||DR Congo|Africa/Lubumbashi
Yanbu|Medina Region||Saudi Arabia|Asia/Riyadh||YNB:Prince Abdulmohsen Bin Abdulaziz
Charleroi|Wallonia||Belgium|Europe/Brussels||CRL:Brussels South Charleroi
Lạng Sơn|||Vietnam|Asia/Bangkok
Az Zawiyah|Az Zawiyah||Libya|Africa/Tripoli
Iquique|Tarapacá||Chile|America/Santiago||IQQ:Diego Aracena
Arish|North Sinai||Egypt|Africa/Cairo||AAC:El Arish
Yuzhno-Sakhalinsk|Sakhalin Oblast||Russia|Asia/Sakhalin||UUS:Yuzhno-Sakhalinsk
Aberdeen|Scotland||UK|Europe/London||ABZ:Aberdeen
Rzeszów|Subcarpathia||Poland|Europe/Warsaw||RZE:Rzeszów-Jasionka
Talca|Maule Region||Chile|America/Santiago
Kassel|Hesse||Germany|Europe/Berlin||KSF:Kassel
Birjand|South Khorasan Province||Iran|Asia/Tehran||XBJ:Birjand
Huánuco|Huanuco||Peru|America/Lima
İzmit|Kocaeli||Turkey|Europe/Istanbul
Birmingham|Alabama|AL|US|America/Chicago||BHM:Birmingham-Shuttlesworth
Laayoune|||Western Sahara|Africa/El_Aaiun||EUN:Laayoune Hassan I
Khirdalan|Abşeron||Azerbaijan|Asia/Baku
Moundou|Logone Occidental||Chad|Africa/Ndjamena
Durrës|Durrës||Albania|Europe/Tirane
La Plata|Buenos Aires||Argentina|America/Argentina/Buenos_Aires
Montgomery|Alabama|AL|US|America/Chicago
Grand Rapids|Michigan|MI|US|America/Detroit||GRR:Gerald R. Ford
Kayes|Kayes||Mali|Africa/Bamako
Kafr ash Shaykh|Kafr el-Sheikh||Egypt|Africa/Cairo
Tebessa|Tebessa||Algeria|Africa/Algiers
Düzce|Düzce||Turkey|Europe/Istanbul
Yamaguchi|Yamaguchi||Japan|Asia/Tokyo
Braga|Braga||Portugal|Europe/Lisbon
Bayamo|Granma||Cuba|America/Havana
Kielce|Świętokrzyskie||Poland|Europe/Warsaw
Hamilton|Waikato||New Zealand|Pacific/Auckland
Bojnurd|North Khorasan||Iran|Asia/Tehran
Hat Yai|Songkhla||Thailand|Asia/Bangkok||HDY:Hat Yai
Khujand|Sughd||Tajikistan|Asia/Dushanbe||LBD:Khujand
Providence|Rhode Island|RI|US|America/New_York||PVD:Rhode Island T. F. Green
Knoxville|Tennessee|TN|US|America/New_York||TYS:McGhee Tyson
Kofu|Yamanashi||Japan|Asia/Tokyo
George|Western Cape||South Africa|Africa/Johannesburg||GRJ:George
Tottori|Tottori||Japan|Asia/Tokyo
Mabalacat City|Central Luzon||Philippines|Asia/Manila||CRK:Clark Clark Air Base
Riohacha|La Guajira||Colombia|America/Bogota
Chilpancingo|Guerrero||Mexico|America/Mexico_City
Pinar del Río|Pinar del Río||Cuba|America/Havana
Kırıkkale|Kırıkkale||Turkey|Europe/Istanbul
Batumi|Ajaria||Georgia|Asia/Tbilisi||BUS:Alexander Kartveli Batumi
Cienfuegos|Cienfuegos||Cuba|America/Havana
Beersheba|Southern District||Israel|Asia/Jerusalem
El Oued|El Oued||Algeria|Africa/Algiers
Mopti|Mopti||Mali|Africa/Bamako
Ad-Damazin|Blue Nile||Sudan|Africa/Khartoum
Dunhuang|Gansu||China|Asia/Shanghai||DNH:Dunhuang Mogao
Kütahya|Kütahya||Turkey|Europe/Istanbul
Potsdam|Brandenburg||Germany|Europe/Berlin
Bolu|Bolu||Turkey|Europe/Istanbul
Abakan|Khakasiya Republic||Russia|Asia/Krasnoyarsk||ABA:Abakan
Fort Lauderdale|Florida|FL|US|America/New_York||FLL:Fort Lauderdale Hollywood
Oradea|Bihor||Romania|Europe/Bucharest||OMR:Oradea
Saarbrücken|Saarland||Germany|Europe/Berlin
Skikda|Skikda||Algeria|Africa/Algiers
Tirmiz|Surxondaryo||Uzbekistan|Asia/Samarkand
Banha|Qalyubia||Egypt|Africa/Cairo
Petropavlovsk-Kamchatsky|Kamchatka||Russia|Asia/Kamchatka||PKC:Yelizovo
Odense|South Denmark||Denmark|Europe/Copenhagen||ODE:Odense Hans Christian Andersen
Quetzaltenango|Quetzaltenango||Guatemala|America/Guatemala
Ploieşti|Prahova||Romania|Europe/Bucharest
Edirne|Edirne||Turkey|Europe/Istanbul
Kasama|Northern||Zambia|Africa/Lusaka
Legaspi|Bicol||Philippines|Asia/Manila||DRP:Bicol
Jizzax|Jizzax||Uzbekistan|Asia/Samarkand
Tiaret|Tiaret||Algeria|Africa/Algiers
La Rioja|La Rioja||Argentina|America/Argentina/La_Rioja
Toliara|Atsimo-Andrefana||Madagascar|Indian/Antananarivo
Chlef|Chlef||Algeria|Africa/Algiers||CFK:Chlef Aboubakr Belkaid
Livingstone|Southern||Zambia|Africa/Lusaka||LVI:Harry Mwanga Nkumbula
Sittwe|Rakhine||Myanmar|Asia/Yangon
Basel|Basel-City||Switzerland|Europe/Zurich
Gulu|Northern Region||Uganda|Africa/Kampala
Uppsala|Uppsala||Sweden|Europe/Stockholm
Santa Ana|Santa Ana||El Salvador|America/El_Salvador
Nador|Oriental||Morocco|Africa/Casablanca||NDR:Nador Al Aaroui
Marsa Matruh|Matruh||Egypt|Africa/Cairo||MUH:Mersa Matruh
Bejaia|Bejaia||Algeria|Africa/Algiers||BJA:Soummam–Abane Ramdane
Salem|Oregon|OR|US|America/Los_Angeles
Karaman|Karaman||Turkey|Europe/Istanbul
Santander|Cantabria||Spain|Europe/Madrid
Tlemcen|Tlemcen||Algeria|Africa/Algiers||TLM:Zenata – Messali El Hadj
Shimla|Himachal Pradesh|HP|India|Asia/Kolkata
Bata|Litoral||Equatorial Guinea|Africa/Malabo||BSG:Bata
Tunja|Boyacá||Colombia|America/Bogota
Isparta|Isparta||Turkey|Europe/Istanbul
Klaipėda|Klaipėda County||Lithuania|Europe/Vilnius
Prizren|Prizren||Kosovo|Europe/Belgrade
Ontario|California|CA|US|America/Los_Angeles||ONT:Ontario
Mansa|Luapula||Zambia|Africa/Lusaka
Carolina|Carolina||Puerto Rico|America/Puerto_Rico
San Luis|San Luis||Argentina|America/Argentina/San_Luis
Ouargla|Ouargla||Algeria|Africa/Algiers
Olsztyn|Warmia-Masuria||Poland|Europe/Warsaw
Jaffna|Northern Province||Sri Lanka|Asia/Colombo||JAF:Jaffna
Arad|Arad||Romania|Europe/Bucharest
Chetumal|Quintana Roo||Mexico|America/Cancun
Pilsen|Plzeňský kraj||Czechia|Europe/Prague
Yopal|Casanare||Colombia|America/Bogota
Florencia|Caquetá||Colombia|America/Bogota
Porto Seguro|Bahia|BA|Brazil|America/Bahia||BPS:Porto Seguro
Pátra|West Greece||Greece|Europe/Athens
Đồng Xoài|||Vietnam|Asia/Ho_Chi_Minh
Awka|Anambra||Nigeria|Africa/Lagos
Tuguegarao|Cagayan Valley||Philippines|Asia/Manila
Mary|Mary||Turkmenistan|Asia/Ashgabat
Linköping|Östergötland||Sweden|Europe/Stockholm||LPI:Linköping City
Bushehr|Bushehr||Iran|Asia/Tehran
Bechar|Bechar||Algeria|Africa/Algiers
Tam Kỳ|||Vietnam|Asia/Ho_Chi_Minh
Ðông Hà|||Vietnam|Asia/Bangkok
Hawalli|Hawalli||Kuwait|Asia/Kuwait
Musoma|Mara||Tanzania|Africa/Dar_es_Salaam
Port-Gentil|Ogooué-Maritime||Gabon|Africa/Libreville||POG:Port Gentil
Sidon|South Governorate||Lebanon|Asia/Beirut
Garissa|Garissa||Kenya|Africa/Nairobi
Salalah|Dhofar||Oman|Asia/Muscat||SLL:Salalah
Aydın|Aydın||Turkey|Europe/Istanbul
Al-Junaynah|Western Darfur||Sudan|Africa/Khartoum
Mostaganem|Mostaganem||Algeria|Africa/Algiers
Haarlem|North Holland||Netherlands|Europe/Amsterdam
Arnhem|Gelderland||Netherlands|Europe/Amsterdam
Kitale|Trans Nzoia||Kenya|Africa/Nairobi
Kunduz|Kunduz||Afghanistan|Asia/Kabul
N'dalatando|Cuanza Norte||Angola|Africa/Luanda
Kindia|Kindia||Guinea|Africa/Conakry
San Juan de los Morros|Guárico||Venezuela|America/Caracas
's-Hertogenbosch|North Brabant||Netherlands|Europe/Amsterdam
Szeged|Csongrád||Hungary|Europe/Budapest
Malakal|Upper Nile||South Sudan|Africa/Juba
Trà Vinh|||Vietnam|Asia/Ho_Chi_Minh
Koudougou|Centre-Ouest||Burkina Faso|Africa/Ouagadougou
Taunggyi|Shan||Myanmar|Asia/Yangon
Dhamar|Dhamar||Yemen|Asia/Aden
Dijon|Bourgogne-Franche-Comté||France|Europe/Paris
Jalapa|Jalapa||Guatemala|America/Guatemala
Tahoua|Tahoua||Niger|Africa/Niamey
Tarija|Tarija||Bolivia|America/La_Paz
Catamarca|Catamarca||Argentina|America/Argentina/Catamarca
Bordj Bou Arreridj|Bordj Bou Arreridj||Algeria|Africa/Algiers
George Town|Penang||Malaysia|Asia/Kuala_Lumpur||PEN:Penang
Gweru|Midlands||Zimbabwe|Africa/Harare
Diourbel|Diourbel||Senegal|Africa/Dakar
Salzburg|Salzburg||Austria|Europe/Vienna||SZG:Salzburg
Tiraspol|Transnistria||Moldova|Europe/Chisinau
Harar|Harari||Ethiopia|Africa/Addis_Ababa
Escuintla|Escuintla||Guatemala|America/Guatemala
Lampang|Lampang||Thailand|Asia/Bangkok
Bạc Liêu|||Vietnam|Asia/Ho_Chi_Minh
Örebro|Örebro||Sweden|Europe/Stockholm
Malabo|Bioko Norte||Equatorial Guinea|Africa/Malabo||SSG:Malabo
Tuy Hòa|||Vietnam|Asia/Ho_Chi_Minh
Port Louis|Port Louis||Mauritius|Indian/Mauritius||MRU:Sir Seewoosagur Ramgoolam
Birendranagar|Karnali Pradesh||Nepal|Asia/Kathmandu
Saint-Denis|Réunion||Reunion|Indian/Reunion||RUN:Roland Garros
Brăila|Brăila||Romania|Europe/Bucharest
Miskolc|Borsod-Abaúj-Zemplén||Hungary|Europe/Budapest
La Serena|Coquimbo Region||Chile|America/Santiago
Xai-Xai|Gaza||Mozambique|Africa/Maputo
San Cristóbal|San Cristóbal||Dominican Republic|America/Santo_Domingo
Limassol|Limassol||Cyprus|Asia/Nicosia
Jackson|Mississippi|MS|US|America/Chicago
Souk Ahras|Souk Ahras||Algeria|Africa/Algiers
Andong|Gyeongsangbuk-do||South Korea|Asia/Seoul
Cairns|Queensland|QLD|Australia|Australia/Brisbane||CNS:Cairns
As Samawah|Al Muthanna||Iraq|Asia/Baghdad
Baqubah|Diyala||Iraq|Asia/Baghdad
Stavanger|Rogaland||Norway|Europe/Oslo||SVG:Stavanger Sola
Koforidua|Eastern||Ghana|Africa/Accra
Logroño|La Rioja||Spain|Europe/Madrid
Erzincan|Erzincan||Turkey|Europe/Istanbul
Kırşehir|Kırşehir||Turkey|Europe/Istanbul
Kokshetau|Aqmola||Kazakhstan|Asia/Almaty||KOV:Kokshetau
Chillán|Ñuble||Chile|America/Santiago
Dili|Díli||Timor-Leste|Asia/Dili||DIL:Presidente Nicolau Lobato
Split|Split-Dalmatia||Croatia|Europe/Zagreb||SPU:Split Saint Jerome
Agadez|Agadez||Niger|Africa/Niamey
Sabha|Sabha||Libya|Africa/Tripoli
Cagliari|Sardinia||Italy|Europe/Rome||CAG:Cagliari Elmas
Tambacounda|Tambacounda||Senegal|Africa/Dakar
Jyväskylä|Central Finland||Finland|Europe/Helsinki
Rimini|Emilia-Romagna||Italy|Europe/Rome||RMI:Federico Fellini
Arar|Northern Borders Region||Saudi Arabia|Asia/Riyadh
Mbanza Kongo|Zaire||Angola|Africa/Luanda
Kiambu|Kiambu||Kenya|Africa/Nairobi
Clermont-Ferrand|Auvergne-Rhône-Alpes||France|Europe/Paris||CFE:Clermont-Ferrand Auvergne airport
Savannah|Georgia|GA|US|America/New_York||SAV:Savannah Hilton Head
Aktau|Mangghystau||Kazakhstan|Asia/Aqtau||SCO:Aktau
Manama|Manama||Bahrain|Asia/Bahrain||BAH:Bahrain
Colima|Colima||Mexico|America/Mexico_City
Lárisa|Thessaly||Greece|Europe/Athens
Matanzas|Matanzas||Cuba|America/Havana||VRA:Juan Gualberto Gomez
Nouadhibou|Dakhlet Nouadhibou||Mauritania|Africa/Nouakchott||NDB:Nouadhibou
Puerto Plata|Puerto Plata||Dominican Republic|America/Santo_Domingo
Jutiapa|Jutiapa||Guatemala|America/Guatemala
Medea|Medea||Algeria|Africa/Algiers
Pécs|Baranya||Hungary|Europe/Budapest||PEV:Pécs-Pogány
Spanish Town|Saint Catherine||Jamaica|America/Jamaica
Urganch|Xorazm||Uzbekistan|Asia/Samarkand||UGC:Urgench
Bukoba|Kagera||Tanzania|Africa/Dar_es_Salaam
Brest|Brittany||France|Europe/Paris||BES:Brest Bretagne airport
Kelowna|British Columbia|BC|Canada|America/Vancouver||YLW:Kelowna
León|León||Nicaragua|America/Managua
Navoiy|Navoiy||Uzbekistan|Asia/Samarkand
Syracuse|New York|NY|US|America/New_York||SYR:Syracuse Hancock
Çanakkale|Canakkale||Turkey|Europe/Istanbul
Shillong|Meghalaya|ML|India|Asia/Kolkata
Aalborg|North Denmark||Denmark|Europe/Copenhagen||AAL:Aalborg
Ghardaia|Ghardaia||Algeria|Africa/Algiers
Saida|Saida||Algeria|Africa/Algiers
Tuzla|Federation of B&H||Bosnia|Europe/Sarajevo||TZL:Tuzla
Columbia|South Carolina|SC|US|America/New_York
Toowoomba|Queensland|QLD|Australia|Australia/Brisbane||WTB:Toowoomba Wellcamp
Paderborn|North Rhine-Westphalia||Germany|Europe/Berlin||PAD:Paderborn Lippstadt
Kimberley|Northern Cape||South Africa|Africa/Johannesburg||KIM:Kimberley
Ciego de Ávila|Ciego de Ávila||Cuba|America/Havana
Maykop|Adygeya Republic||Russia|Europe/Moscow
Bondoukou|Zanzan||Ivory Coast|Africa/Abidjan
Tobruk|Al Butnan||Libya|Africa/Tripoli
Piteşti|Arges||Romania|Europe/Bucharest
Potosí|Potosí||Bolivia|America/La_Paz
Ghazni|Ghazni||Afghanistan|Asia/Kabul
Ilam|Ilam Province||Iran|Asia/Tehran
Comodoro Rivadavia|Chubut||Argentina|America/Argentina/Catamarca||CRD:General Enrique Mosconi
Norilsk|Krasnoyarskiy||Russia|Asia/Krasnoyarsk||NSK:Alykel
Coimbra|Coimbra||Portugal|Europe/Lisbon
Mtwara|Mtwara||Tanzania|Africa/Dar_es_Salaam
Buea|South-West||Cameroon|Africa/Douala
Ayacucho|Ayacucho||Peru|America/Lima
Abéché|Ouadaï||Chad|Africa/Ndjamena
Darwin|Northern Territory|NT|Australia|Australia/Darwin||DRW:Darwin RAAF Darwin
Shinyanga|Shinyanga||Tanzania|Africa/Dar_es_Salaam
Siem Reap|Siem Reap||Cambodia|Asia/Phnom_Penh||SAI:Siem Reap-Angkor
Lausanne|Vaud||Switzerland|Europe/Zurich
Kairouan|Kairouan||Tunisia|Africa/Tunis
Sarh|Moyen-Chari||Chad|Africa/Ndjamena
Sekondi-Takoradi|Western||Ghana|Africa/Accra
Bizerte|Banzart||Tunisia|Africa/Tunis
Bertoua|East||Cameroon|Africa/Douala
Jacmel|Sud-Est||Haiti|America/Port-au-Prince
Vĩnh Long|||Vietnam|Asia/Ho_Chi_Minh
Praia|Praia||Cape Verde|Atlantic/Cape_Verde||RAI:Nelson Mandela
Ponce|Ponce||Puerto Rico|America/Puerto_Rico
Bhisho|Eastern Cape||South Africa|Africa/Johannesburg
Irákleion|Crete||Greece|Europe/Athens||HER:Heraklion Nikos Kazantzakis
Antsiranana|Diana||Madagascar|Indian/Antananarivo
Dawei|Tanintharyi||Myanmar|Asia/Yangon
Phủ Lý|||Vietnam|Asia/Bangkok
San José del Cabo|Baja California Sur||Mexico|America/Mazatlan||SJD:Los Cabos
Bacău|Bacău||Romania|Europe/Bucharest||BCM:Bacău George Enescu
Rabak|White Nile||Sudan|Africa/Khartoum
Tây Ninh|||Vietnam|Asia/Ho_Chi_Minh
Kutaisi|Imereti||Georgia|Asia/Tbilisi||KUT:David the Builder Kutaisi
Cap-Haïtien|Nord||Haiti|America/Port-au-Prince||CAP:Cap Haitien
Laghouat|Laghouat||Algeria|Africa/Algiers
Sibiu|Sibiu||Romania|Europe/Bucharest||SBZ:Sibiu
Abakaliki|Ebonyi||Nigeria|Africa/Lagos
Đồng Hới|||Vietnam|Asia/Bangkok
Valdivia|Los Ríos Region||Chile|America/Santiago
Gao|Gao||Mali|Africa/Bamako
M'Sila|M'Sila||Algeria|Africa/Algiers
Franceville|Haut-Ogooué||Gabon|Africa/Libreville
Dunedin|Otago||New Zealand|Pacific/Auckland
Charleston|South Carolina|SC|US|America/New_York||CHS:Charleston
Innsbruck|Tyrol||Austria|Europe/Vienna||INN:Innsbruck
Manokwari|West Papua||Indonesia|Asia/Jayapura
Surat Thani|Surat Thani||Thailand|Asia/Bangkok
Ajdabiya|Al Wahat||Libya|Africa/Tripoli
Jijel|Jijel||Algeria|Africa/Algiers||GJL:Jijel Ferhat Abbas
Abengourou|Comoé||Ivory Coast|Africa/Abidjan
Ho|Volta||Ghana|Africa/Accra
Lào Cai|||Vietnam|Asia/Bangkok
Udon Thani|Udon Thani||Thailand|Asia/Bangkok||UTH:Udon Thani
Umeå|Västerbotten||Sweden|Europe/Stockholm||UME:Umeå
Masaya|Masaya||Nicaragua|America/Managua
Mardin|Mardin||Turkey|Europe/Istanbul
Zwolle|Overijssel||Netherlands|Europe/Amsterdam
Baidoa|Bay||Somalia|Africa/Mogadishu
Tokat|Tokat||Turkey|Europe/Istanbul
Al Bayda'|Al Jabal al Akhdar||Libya|Africa/Tripoli||LAQ:Al Abraq
Győr|Győr-Moson-Sopron||Hungary|Europe/Budapest
Copiapó|Atacama||Chile|America/Santiago
Quibdó|Chocó||Colombia|America/Bogota
Guelmim|Guelmim-Oued Noun||Morocco|Africa/Casablanca
Shahr-e Kord|Chaharmahal and Bakhtiari||Iran|Asia/Tehran
Zacatecas|Zacatecas||Mexico|America/Mexico_City
Bingöl|Bingöl||Turkey|Europe/Istanbul
Idlib|Idlib||Syria|Asia/Damascus
Leiria|Leiria||Portugal|Europe/Lisbon
Puno|Puno||Peru|America/Lima
Sakakah|Al Jawf Region||Saudi Arabia|Asia/Riyadh||AJF:Al-Jawf
Rustavi|Kvemo Kartli||Georgia|Asia/Tbilisi
Västerås|Västmanland||Sweden|Europe/Stockholm
Opole|Opole Voivodeship||Poland|Europe/Warsaw
Siguatepeque|Comayagua||Honduras|America/Tegucigalpa||XPL:Palmerola
Yevlakh|Yevlax City||Azerbaijan|Asia/Baku
Wau|Western Bahr al Ghazal||South Sudan|Africa/Juba
Chiang Mai|Chiang Mai||Thailand|Asia/Bangkok||CNX:Chiang Mai
Lafia|Nassarawa||Nigeria|Africa/Lagos
Sancti Spíritus|Sancti Spíritus||Cuba|America/Havana
Nakhon Ratchasima|Nakhon Ratchasima||Thailand|Asia/Bangkok
Chinandega|Chinandega||Nicaragua|America/Managua
Topeka|Kansas|KS|US|America/Chicago
Puerto Ayacucho|Amazonas||Venezuela|America/Caracas
Les Cayes|Sud||Haiti|America/Port-au-Prince
Savannakhet|Savannahkhét||Laos|Asia/Vientiane
Giresun|Giresun||Turkey|Europe/Istanbul
Kastamonu|Kastamonu||Turkey|Europe/Istanbul
Ajlun|Ajlun||Jordan|Asia/Amman
Kuopio|North Savo||Finland|Europe/Helsinki||KUO:Kuopio
Karabük|Karabük||Turkey|Europe/Istanbul
Bălţi|Bălţi||Moldova|Europe/Chisinau
Willemstad|||Curacao|America/Curacao||CUR:Hato
Semnan|Semnan||Iran|Asia/Tehran
San Francisco de Macorís|Duarte||Dominican Republic|America/Santo_Domingo
Santa Tecla|La Libertad||El Salvador|America/El_Salvador
Ouahigouya|Nord||Burkina Faso|Africa/Ouagadougou
Ağrı|Ağrı||Turkey|Europe/Istanbul
Leeuwarden|Friesland||Netherlands|Europe/Amsterdam
Bến Tre|||Vietnam|Asia/Ho_Chi_Minh
Salvaleón de Higüey|La Altagracia||Dominican Republic|America/Santo_Domingo
Relizane|Relizane||Algeria|Africa/Algiers
Manas|Jalal-Abad||Kyrgyzstan|Asia/Bishkek
Ubon Ratchathani|Ubon Ratchathani||Thailand|Asia/Bangkok
Cherkessk|Karachayevo-Cherkesiya Republic||Russia|Europe/Moscow
Maastricht|Limburg||Netherlands|Europe/Amsterdam||MST:Maastricht Aachen
Tekirdağ|Tekirdağ||Turkey|Europe/Istanbul
Kaya|Centre-Nord||Burkina Faso|Africa/Ouagadougou
Bern|Bern||Switzerland|Europe/Zurich
Lahti|Paijat-Hame||Finland|Europe/Helsinki
Stara Zagora|Stara Zagora||Bulgaria|Europe/Sofia
Ondjiva|Cunene||Angola|Africa/Luanda
Bergamo|Lombardy||Italy|Europe/Rome||BGY:Il Caravaggio
Ruse|Ruse||Bulgaria|Europe/Sofia
Hartford|Connecticut|CT|US|America/New_York||BDL:Bradley
Dolisie|Niari||Congo|Africa/Brazzaville
West Palm Beach|Florida|FL|US|America/New_York||DJT:President Donald J. Trump
Trento|Trentino-Alto Adige||Italy|Europe/Rome
San Carlos|Cojedes||Venezuela|America/Caracas
Perugia|Umbria||Italy|Europe/Rome||PEG:Perugia San Francesco d'Assisi – Umbria
Guelma|Guelma||Algeria|Africa/Algiers
Nabatiye et Tahta|Nabatiye||Lebanon|Asia/Beirut
Rize|Rize||Turkey|Europe/Istanbul
Pescara|Abruzzo||Italy|Europe/Rome||PSR:Abruzzo
Battambang|Battambang||Cambodia|Asia/Phnom_Penh
Vĩnh Yên|||Vietnam|Asia/Bangkok
Fujairah|Fujairah||UAE|Asia/Dubai||FJR:Fujairah
Reykjavík|Capital Region||Iceland|Atlantic/Reykjavik||KEF:Keflavik
Huaraz|Ancash||Peru|America/Lima
Lhasa|Tibet||China|Asia/Shanghai
Hưng Yên|||Vietnam|Asia/Bangkok
Zielona Góra|Lubusz||Poland|Europe/Warsaw
Setúbal|District of Setúbal||Portugal|Europe/Lisbon
Nakhon Pathom|Nakhon Pathom||Thailand|Asia/Bangkok
Abomey|Zou||Benin|Africa/Porto-Novo
Sokodé|Centrale||Togo|Africa/Lome
Jalingo|Taraba||Nigeria|Africa/Lagos
Nyíregyháza|Szabolcs-Szatmár-Bereg||Hungary|Europe/Budapest
Banfora|Cascades||Burkina Faso|Africa/Ouagadougou
Punta Arenas|Region of Magallanes||Chile|America/Punta_Arenas||PUQ:President Carlos Ibáñez
Kristiansand|Agder||Norway|Europe/Oslo||KRS:Kristiansand
Kyzyl|Republic of Tyva||Russia|Asia/Krasnoyarsk
Taldykorgan|||Kazakhstan|Asia/Almaty
Orléans|Centre||France|Europe/Paris
Rouen|Normandy||France|Europe/Paris
Uzhhorod|Transcarpathia||Ukraine|Europe/Kiev
Vlorë|Vlorë||Albania|Europe/Tirane
Amasya|Amasya||Turkey|Europe/Istanbul
Mendoza|Mendoza||Argentina|America/Argentina/Mendoza||MDZ:Governor Francisco Gabrielli
Mandera|Mandera||Kenya|Africa/Nairobi
Gyumri|Shirak||Armenia|Asia/Yerevan||LWN:Shirak
Gorzów Wielkopolski|Lubusz||Poland|Europe/Warsaw
Aryanah|Ariana||Tunisia|Africa/Tunis
Khenchela|Khenchela||Algeria|Africa/Algiers
Khon Kaen|Khon Kaen||Thailand|Asia/Bangkok
Springfield|Illinois|IL|US|America/Chicago
Pleiku|||Vietnam|Asia/Ho_Chi_Minh
Salto|Salto||Uruguay|America/Montevideo
Siirt|Siirt||Turkey|Europe/Istanbul
Louga|Louga||Senegal|Africa/Dakar
Jönköping|Jönköping||Sweden|Europe/Stockholm
Lansing|Michigan|MI|US|America/Detroit
Satu Mare|Satu Mare||Romania|Europe/Bucharest
Kisii|Kisii||Kenya|Africa/Nairobi
Guanare|Portuguesa||Venezuela|America/Caracas
Laoag|Ilocos||Philippines|Asia/Manila||LAO:Laoag
Port Blair|Andaman and Nicobar||India|Asia/Kolkata||IXZ:Veer Savarkar INS Utkrosh
Kandy|Central||Sri Lanka|Asia/Colombo
Kilis|Kilis||Turkey|Europe/Istanbul
Chiquimula|Chiquimula||Guatemala|America/Guatemala
Mongu|Western||Zambia|Africa/Lusaka
Mulhouse|Grand Est||France|Europe/Paris||BSL:EuroAirport Basel–Mulhouse–Freiburg
Beau Bassin-Rose Hill|Plaines Wilhems||Mauritius|Indian/Mauritius
Namur|Wallonia||Belgium|Europe/Brussels
Bokhtar|Khatlon||Tajikistan|Asia/Dushanbe||KQT:Bokhtar
Manzini|Manzini||Eswatini|Africa/Mbabane||SHO:King Mswati III
St. John's|Newfoundland and Labrador|NL|Canada|America/St_Johns||YYT:St. John's
Bender|Bender Municipality||Moldova|Europe/Chisinau
Mbombela|Mpumalanga||South Africa|Africa/Johannesburg||MQP:Kruger Mpumalanga
Gabès|Qābis||Tunisia|Africa/Tunis
Pisa|Tuscany||Italy|Europe/Rome||PSA:Pisa
Kecskemét|Bács-Kiskun||Hungary|Europe/Budapest
San Juan|San Juan||Argentina|America/Argentina/San_Juan
Matagalpa|Matagalpa||Nicaragua|America/Managua
Baia Mare|Maramureş||Romania|Europe/Bucharest
Mascara|Mascara||Algeria|Africa/Algiers
Trincomalee|Eastern Province||Sri Lanka|Asia/Colombo
Sohar|Al Batinah North||Oman|Asia/Muscat
Birnin Kebbi|Kebbi||Nigeria|Africa/Lagos
Rijeka|Primorsko-Goranska||Croatia|Europe/Zagreb||RJK:Rijeka
As Salt|Balqa||Jordan|Asia/Amman
Mitrovicë|Mitrovica||Kosovo|Europe/Belgrade
Elista|Kalmykiya Republic||Russia|Europe/Moscow
Rayong|Rayong||Thailand|Asia/Bangkok||UTP:U-Tapao–Rayong–Pattaya
Sirte|Surt||Libya|Africa/Tripoli
Dakhla|||Western Sahara|Africa/El_Aaiun||VIL:Dakhla
Sơn La|||Vietnam|Asia/Bangkok
Mingachevir|Mingǝcevir||Azerbaijan|Asia/Baku
Drammen|||Norway|Europe/Oslo
Funchal|Madeira||Portugal|Atlantic/Madeira||FNC:Cristiano Ronaldo
Burbank|California|CA|US|America/Los_Angeles||BUR:Hollywood Burbank Bob Hope
Hòa Bình|||Vietnam|Asia/Bangkok
Jizan|Jazan Region||Saudi Arabia|Asia/Riyadh
Tuyên Quang|||Vietnam|Asia/Bangkok
Mostar|Federation of B&H||Bosnia|Europe/Sarajevo||OMO:Mostar
Zhezqazghan|||Kazakhstan|Asia/Almaty||DZN:Zhezkazgan National
Tizi Ouzou|Tizi Ouzou||Algeria|Africa/Algiers
Kara|Kara||Togo|Africa/Lome
Séguéla|Woroba||Ivory Coast|Africa/Abidjan
Totonicapán|Totonicapán||Guatemala|America/Guatemala
Ad-Damir|River Nile||Sudan|Africa/Khartoum
Berbérati|Mambéré-Kadéï||Central African Rep.|Africa/Bangui
Male|Kaafu Atoll||Maldives|Indian/Maldives||MLE:Velana
Gardez|Paktia||Afghanistan|Asia/Kabul
Kolda|Kolda||Senegal|Africa/Dakar
Viseu|Viseu||Portugal|Europe/Lisbon
Buzău|Buzău||Romania|Europe/Bucharest
Reus|Catalonia||Spain|Europe/Madrid||REU:Reus
Francistown|City of Francistown||Botswana|Africa/Gaborone||FRW:Phillip Gaonwe Matante
Liberec|Liberecký kraj||Czechia|Europe/Prague
Santa Rosa|La Pampa||Argentina|America/Argentina/Salta
Piatra Neamţ|Neamţ||Romania|Europe/Bucharest
Darnah|Darnah||Libya|Africa/Tripoli
La Vega|La Vega||Dominican Republic|America/Santo_Domingo
Mormugao|Goa|GA|India|Asia/Kolkata||GOX:Manohar
Nakhon Si Thammarat|Nakhon Si Thammarat||Thailand|Asia/Bangkok
Maldonado|Maldonado||Uruguay|America/Montevideo
Zonguldak|Zonguldak||Turkey|Europe/Istanbul
Iğdır|Iğdır||Turkey|Europe/Istanbul
Székesfehérvár|Fejér||Hungary|Europe/Budapest
Khanty-Mansiysk|Khanty-Mansia||Russia|Asia/Yekaterinburg
Ébolowa|South||Cameroon|Africa/Douala
Albany|New York|NY|US|America/New_York||ALB:Albany
Elbasan|Elbasan||Albania|Europe/Tirane
Yên Bái|||Vietnam|Asia/Bangkok
Puerto Barrios|Izabal||Guatemala|America/Guatemala
Vasco da Gama|Goa|GA|India|Asia/Kolkata||GOI:Goa Dabolim
Klagenfurt am Wörthersee|Carinthia||Austria|Europe/Vienna||KLU:Klagenfurt
Gangtok|Sikkim|SK|India|Asia/Kolkata
Girona|Catalonia||Spain|Europe/Madrid||GRO:Girona-Costa Brava
Punta Cana|La Altagracia||Dominican Republic|America/Santo_Domingo||PUJ:Punta Cana
P'yongsong|South Pyongan||North Korea|Asia/Pyongyang
Chanthaburi|Chanthaburi||Thailand|Asia/Bangkok
Tucupita|Delta Amacuro||Venezuela|America/Caracas
Santiago de Compostela|Galicia||Spain|Europe/Madrid||SCQ:Santiago-Rosalía de Castro
Olomouc|Olomoucký||Czechia|Europe/Prague
Šiauliai|Siauliai||Lithuania|Europe/Vilnius
Hualien City|Taiwan||Taiwan|Asia/Taipei||HUN:Hualien Chiashan
Burao|Togdheer||Somalia|Africa/Mogadishu
Kohima|Nagaland|NL|India|Asia/Kolkata
Choma|Southern||Zambia|Africa/Lusaka
Thimphu|Thimphu||Bhutan|Asia/Thimphu
Bridgetown|Saint Michael||Barbados|America/Barbados||BGI:Grantley Adams
Silvassa|Dadra and Nagar Haveli and Daman and Diu||India|Asia/Kolkata
Dar'a|Daraa||Syria|Asia/Damascus
Erdenet|Orhon||Mongolia|Asia/Ulaanbaatar
Gambēla|Gambela||Ethiopia|Africa/Addis_Ababa
Jérémie|GrandʼAnse||Haiti|America/Port-au-Prince
Brikama|Western||Gambia|Africa/Banjul
Naxçıvan|Nakhichevan||Azerbaijan|Asia/Baku||NAJ:Nakhchivan
Chimaltenango|Chimaltenango||Guatemala|America/Guatemala
Magway|Magway||Myanmar|Asia/Yangon
Tumbes|Tumbes||Peru|America/Lima
Yasuj|Kohgiluyeh and Boyer-Ahmad||Iran|Asia/Tehran
Schwerin|Mecklenburg-Vorpommern||Germany|Europe/Berlin
Estelí|Estelí||Nicaragua|America/Managua
Maribor|Maribor||Slovenia|Europe/Ljubljana
Khost|Khowst||Afghanistan|Asia/Kabul
Río Gallegos|Santa Cruz||Argentina|America/Argentina/Rio_Gallegos||RGL:Piloto Civil Norberto Fernández
Shkodër|Shkodër||Albania|Europe/Tirane
Burdur|Burdur||Turkey|Europe/Istanbul
San Carlos de Bariloche|Rio Negro||Argentina|America/Argentina/Salta||BRC:Teniente Luis Candelaria
Inhambane|Inhambane||Mozambique|Africa/Maputo
Gafsa|Gafsa||Tunisia|Africa/Tunis
Labuan|Labuan||Malaysia|Asia/Kuala_Lumpur
Lindi|Lindi||Tanzania|Africa/Dar_es_Salaam
Aqaba|Aqaba||Jordan|Asia/Amman||AQJ:King Hussein
Djougou|Donga||Benin|Africa/Porto-Novo
Gjakovë|Gjakova||Kosovo|Europe/Belgrade
Yala|Yala||Thailand|Asia/Bangkok
České Budějovice|Jihočeský kraj||Czechia|Europe/Prague||JCL:České Budějovice South Bohemian
Monastir|Al Munastīr||Tunisia|Africa/Tunis
Râmnicu Vâlcea|Vâlcea||Romania|Europe/Bucharest
Galle|Southern||Sri Lanka|Asia/Colombo
Jinja|Eastern Region||Uganda|Africa/Kampala
Nouméa|South Province||New Caledonia|Pacific/Noumea||NOU:La Tontouta
Sunyani|Bono||Ghana|Africa/Accra
Magadan|Magadan Oblast||Russia|Asia/Magadan
Njombe|Njombe||Tanzania|Africa/Dar_es_Salaam
Ratchaburi|Ratchaburi||Thailand|Asia/Bangkok
Muğla|Muğla||Turkey|Europe/Istanbul
Muan|Jeollanam-do||South Korea|Asia/Seoul||MWX:Muan
Kars|Kars||Turkey|Europe/Istanbul
Tartu|Tartu||Estonia|Europe/Tallinn
Niğde|Niğde||Turkey|Europe/Istanbul
Myitkyina|Kachin||Myanmar|Asia/Yangon
Thakhèk|Khammouan||Laos|Asia/Vientiane
Chinhoyi|Mashonaland West||Zimbabwe|Africa/Harare
Amran|Omran||Yemen|Asia/Aden
Hradec Králové|Královéhradecký kraj||Czechia|Europe/Prague
Çankırı|Çankırı||Turkey|Europe/Istanbul
Retalhuleu|Retalhuleu||Guatemala|America/Guatemala
Palmerston North|Manawatu-Wanganui||New Zealand|Pacific/Auckland
Guliston|Sirdaryo Region||Uzbekistan|Asia/Tashkent
Ústí nad Labem|Ústecký kraj||Czechia|Europe/Prague
Masvingo|Masvingo||Zimbabwe|Africa/Harare
Pleven|Pleven||Bulgaria|Europe/Sofia
Wajir|Wajir||Kenya|Africa/Nairobi
New Plymouth|Taranaki||New Zealand|Pacific/Auckland
Botoşani|Botoşani||Romania|Europe/Bucharest
Fort-de-France|Martinique||Martinique|America/Martinique||FDF:Martinique Aimé Césaire
Ancona|The Marches||Italy|Europe/Rome
Trenton|New Jersey|NJ|US|America/New_York
Granada|Granada||Nicaragua|America/Managua
Lankaran|Lənkəran||Azerbaijan|Asia/Baku
Shrirampur|Maharashtra|MH|India|Asia/Kolkata||SAG:Shirdi
Houmt Souk|Madanīn||Tunisia|Africa/Tunis||DJE:Djerba Zarzis
Miragoâne|Nippes||Haiti|America/Port-au-Prince
Hongseong|Chungcheongnam-do||South Korea|Asia/Seoul
Kalibo|Western Visayas||Philippines|Asia/Manila||KLO:Kalibo
Sambava|Sava||Madagascar|Indian/Antananarivo
Pardubice|Pardubický||Czechia|Europe/Prague||PED:Pardubice
Al Bahah|Al Bahah Region||Saudi Arabia|Asia/Riyadh
Ben Arous|Bin ‘Arūs||Tunisia|Africa/Tunis
Yozgat|Yozgat||Turkey|Europe/Istanbul
Balkanabat|Balkan||Turkmenistan|Asia/Ashgabat
Arecibo|Arecibo||Puerto Rico|America/Puerto_Rico
Kadugli|Southern Kordofan||Sudan|Africa/Khartoum
Santa Fe|New Mexico|NM|US|America/Denver
Brindisi|Apulia||Italy|Europe/Rome||BDS:Brindisi
Lerik|Lerik||Azerbaijan|Asia/Baku
Caguas|Caguas||Puerto Rico|America/Puerto_Rico
Toledo|Castille-La Mancha||Spain|Europe/Madrid
Al Farwaniyah|Al Farwaniyah||Kuwait|Asia/Kuwait
Tulcán|Carchi||Ecuador|America/Guayaquil
Tagbilaran|Central Visayas||Philippines|Asia/Manila||TAG:Bohol-Panglao
Navegantes|Santa Catarina|SC|Brazil|America/Sao_Paulo||NVT:Ministro Victor Konder
Nitra|Nitriansky kraj||Slovakia|Europe/Bratislava
Gbarnga|Bong||Liberia|Africa/Monrovia
Melilla|Melilla||Spain|Africa/Ceuta
Galway|Connaught||Ireland|Europe/Dublin
Panevėžys|Panevėžys||Lithuania|Europe/Vilnius
Treviso|Veneto||Italy|Europe/Rome||TSF:Treviso
Arauca|Arauca||Colombia|America/Bogota
El Bayadh|El Bayadh||Algeria|Africa/Algiers
Maun|North-West||Botswana|Africa/Gaborone||MUB:Maun
Al Marj|Al Marj||Libya|Africa/Tripoli
Makeni|Northern Province||Sierra Leone|Africa/Freetown
Gia Nghĩa|||Vietnam|Asia/Ho_Chi_Minh
Puerto Maldonado|Madre de Dios||Peru|America/Lima
Vwawa|Songwe||Tanzania|Africa/Dar_es_Salaam
Gonaïves|Artibonite||Haiti|America/Port-au-Prince
Rivera|Rivera||Uruguay|America/Montevideo
Dien Bien Phu|||Vietnam|Asia/Bangkok
Tlaxcala|Tlaxcala||Mexico|America/Mexico_City
Kasserine|Al Qaşrayn||Tunisia|Africa/Tunis
Karakol|Issyk-Kul||Kyrgyzstan|Asia/Bishkek
Suceava|Suceava||Romania|Europe/Bucharest||SCV:Suceava Ștefan cel Mare
Trinidad|El Beni||Bolivia|America/La_Paz
Timbuktu|Tombouctou||Mali|Africa/Bamako||TOM:Tombouktou
Saint-Pierre|Réunion||Reunion|Indian/Reunion||ZSE:Saint-Pierre Pierrefonds
Techiman|Bono East||Ghana|Africa/Accra
Darhan|Darhan Uul||Mongolia|Asia/Ulaanbaatar
Sliven|Sliven||Bulgaria|Europe/Sofia
Ceuta|Ceuta||Spain|Europe/Madrid
Pori|Satakunta||Finland|Europe/Helsinki
Al Kharjah|New Valley||Egypt|Africa/Cairo
Bambari|Ouaka||Central African Rep.|Africa/Bangui
Lodwar|Turkana||Kenya|Africa/Nairobi
Prešov|Prešovský kraj||Slovakia|Europe/Bratislava
David|Chiriquí||Panama|America/Panama
Montego Bay|St. James||Jamaica|America/Jamaica||MBJ:Sangster
Muş|Muş||Turkey|Europe/Istanbul
Pernik|Pernik||Bulgaria|Europe/Sofia
Madaba|Madaba||Jordan|Asia/Amman
Nakhon Sawan|Nakhon Sawan||Thailand|Asia/Bangkok
Bolgatanga|Upper East||Ghana|Africa/Accra
Tamanghasset|Tamanrasset||Algeria|Africa/Algiers||TMR:Aguenar – Hadj Bey Akhamok
Bartın|Bartın||Turkey|Europe/Istanbul
Luzern|Lucerne||Switzerland|Europe/Zurich
Paysandú|Paysandú||Uruguay|America/Montevideo
Guaynabo|Guaynabo||Puerto Rico|America/Puerto_Rico
Reşiţa|Caraş-Severin||Romania|Europe/Bucharest
Žilina|Žilinský kraj||Slovakia|Europe/Bratislava
Aveiro|Aveiro||Portugal|Europe/Lisbon
Buta|Bas-Uele||DR Congo|Africa/Lubumbashi
Atakpamé|Plateaux||Togo|Africa/Lome
Meru|Meru||Kenya|Africa/Nairobi
Nyeri|Nyeri||Kenya|Africa/Nairobi
Rikaze|Tibet||China|Asia/Shanghai||RKZ:Xigaze Peace Shigatse Air Base
Drobeta-Turnu Severin|Mehedinţi||Romania|Europe/Bucharest
Lelystad|Flevoland||Netherlands|Europe/Amsterdam
Huehuetenango|Huehuetenango||Guatemala|America/Guatemala
Dosso|Dosso||Niger|Africa/Niamey
Phuket|Phuket||Thailand|Asia/Bangkok||HKT:Phuket
Mamou|Mamou||Guinea|Africa/Conakry
Catanzaro|Calabria||Italy|Europe/Rome
Bistriţa|Bistriţa-Năsăud||Romania|Europe/Bucharest
Chiang Rai|Chiang Rai||Thailand|Asia/Bangkok||CEI:Mae Fah Luang - Chiang Rai
Sagaing|Sagain||Myanmar|Asia/Yangon
Isiolo|Isiolo||Kenya|Africa/Nairobi
Joensuu|North Karelia||Finland|Europe/Helsinki
Santa Cruz del Quiché|Quiché||Guatemala|America/Guatemala
Zahle|Beqaa||Lebanon|Asia/Beirut
Daugavpils|Daugavpils||Latvia|Europe/Riga
Wa|Upper West||Ghana|Africa/Accra
Vanadzor|Lori||Armenia|Asia/Yerevan
Kouvola|Kymenlaakso||Finland|Europe/Helsinki
Szombathely|Vas||Hungary|Europe/Budapest
Colón|Colón||Panama|America/Panama
Kuacjok|Warrap||South Sudan|Africa/Juba
Pakse|Champasak||Laos|Asia/Vientiane||PKZ:Pakse
Luleå|Norrbotten||Sweden|Europe/Stockholm||LLA:Luleå
Hakkâri|Hakkâri||Turkey|Europe/Istanbul
Ouarzazate|Drâa-Tafilalet||Morocco|Africa/Casablanca||OZZ:Ouarzazate
Nazareth|Northern District||Israel|Asia/Jerusalem
Mazatenango|Suchitepeque||Guatemala|America/Guatemala
Suva|Central||Fiji|Pacific/Fiji||SUV:Nausori
Cozumel|Quintana Roo||Mexico|America/Cancun||CZM:Cozumel
Santa Cruz de Barahona|Barahona||Dominican Republic|America/Santo_Domingo
Mafikeng|North-West||South Africa|Africa/Johannesburg
Luxembourg|Luxembourg||Luxembourg|Europe/Luxembourg||LUX:Luxembourg-Findel
Mineralnye Vody|Stavropol' Kray||Russia|Europe/Moscow||MRV:Mineralnye Vody
Babahoyo|Los Ríos||Ecuador|America/Guayaquil
Lae|Morobe||Papua New Guinea|Pacific/Port_Moresby||LAE:Nadzab Tomodachi
Ramla|Central District||Israel|Asia/Jerusalem
Sakon Nakhon|Sakon Nakhon||Thailand|Asia/Bangkok
Mbabane|Hhohho||Eswatini|Africa/Mbabane
Maymana|Faryab||Afghanistan|Asia/Kabul
La Libertad|Guayas||Ecuador|America/Guayaquil||SNC:General Ulpiano Paez
Ciudad Choluteca|Choluteca||Honduras|America/Tegucigalpa
Buchanan|Grand Bassa||Liberia|Africa/Monrovia
Sankt Gallen|Saint Gallen||Switzerland|Europe/Zurich
Turbat|Balochistan||Pakistan|Asia/Karachi||TUK:Turbat
Osijek|Osječko-Baranjska||Croatia|Europe/Zagreb
Nevşehir|Nevşehir||Turkey|Europe/Istanbul||NAV:Nevşehir Kapadokya
Kampong Chhnang|Kampong Chhnang||Cambodia|Asia/Phnom_Penh
Trujillo Alto|Trujillo Alto||Puerto Rico|America/Puerto_Rico
Rundu|Kavango East||Namibia|Africa/Windhoek
Pedro Juan Caballero|Amambay||Paraguay|America/Asuncion
Bismarck|North Dakota|ND|US|America/Chicago
Kumanovo|Kumanovo||North Macedonia|Europe/Skopje
Encarnación|Itapúa||Paraguay|America/Asuncion||ENO:Teniente Ramon A. Ayub Gonzalez
Gävle|Gävleborg||Sweden|Europe/Stockholm
Molepolole|Kweneng||Botswana|Africa/Gaborone
Keren|Anseba||Eritrea|Africa/Asmara
Moroni|Grande Comore||Comoros|Indian/Comoro
Am Timan|Salamat||Chad|Africa/Ndjamena
Banská Bystrica|Banskobystrický kraj||Slovakia|Europe/Bratislava
Bilecik|Bilecik||Turkey|Europe/Istanbul
Bosaso|Bari||Somalia|Africa/Mogadishu||BSA:Bender Qassim
Kilifi|Kilifi||Kenya|Africa/Nairobi
Fort Myers|Florida|FL|US|America/New_York||RSW:Southwest Florida
Gbadolite|Nord-Ubangi||DR Congo|Africa/Kinshasa
Prilep|Prilep||North Macedonia|Europe/Skopje
Al Buraymi|Al Buraimi||Oman|Asia/Muscat
Birobidzhan|Jewish Autonomous Oblast||Russia|Asia/Vladivostok
Walvis Bay|Erongo||Namibia|Africa/Windhoek||WVB:Walvis Bay
Cao Bằng|||Vietnam|Asia/Bangkok
Târgu Jiu|Gorj||Romania|Europe/Bucharest
Asaba|Delta||Nigeria|Africa/Lagos||ABB:Asaba
Bonao|Monseñor Nouel||Dominican Republic|America/Santo_Domingo
Fada N'gourma|Est||Burkina Faso|Africa/Ouagadougou
Mayagüez|Mayagüez||Puerto Rico|America/Puerto_Rico
Sihanoukville|Preah Sihanouk||Cambodia|Asia/Phnom_Penh||KOS:Sihanouk
Zlín|Zlín||Czechia|Europe/Prague
San Juan de la Maguana|San Juan||Dominican Republic|America/Santo_Domingo
Oyem|Woleu-Ntem||Gabon|Africa/Libreville
Lappeenranta|South Karelia||Finland|Europe/Helsinki||LPP:Lappeenranta
Shumen|Shumen||Bulgaria|Europe/Sofia
Abancay|Apurímac||Peru|America/Lima
Guanajuato|Guanajuato||Mexico|America/Mexico_City
Nizwa|Ad Dakhiliyah||Oman|Asia/Muscat
Larnaca|Larnaka||Cyprus|Asia/Nicosia||LCA:Larnaca
Busia|Busia||Kenya|Africa/Nairobi
Bouar|Nana-Mambéré||Central African Rep.|Africa/Bangui
Migori|Migori||Kenya|Africa/Nairobi
Medenine|Madanīn||Tunisia|Africa/Tunis
Trujillo|Trujillo||Venezuela|America/Caracas
Yalova|Yalova||Turkey|Europe/Istanbul
Szolnok|Jász-Nagykun-Szolnok||Hungary|Europe/Budapest
Växjö|Kronoberg||Sweden|Europe/Stockholm
Tôlanaro|Anosy||Madagascar|Indian/Antananarivo
Sur|Southeastern Governorate||Oman|Asia/Muscat
Panjim|Goa|GA|India|Asia/Kolkata
Doba|Logone Oriental||Chad|Africa/Ndjamena
Gwadar|Balochistan||Pakistan|Asia/Karachi||GWD:New Gwadar
Ain Temouchent|Ain Temouchent||Algeria|Africa/Algiers
Pala|Mayo-Kebbi Ouest||Chad|Africa/Ndjamena
Lamezia Terme|Calabria||Italy|Europe/Rome||SUF:Lamezia Terme Sant'Eufemia
Halmstad|Halland||Sweden|Europe/Stockholm
Nabeul|Nābul||Tunisia|Africa/Tunis
Faro|Faro||Portugal|Europe/Lisbon||FAO:Faro - Gago Coutinho
Şirvan|Shirvan||Azerbaijan|Asia/Baku
Dimbokro|Lacs||Ivory Coast|Africa/Abidjan
Faranah|Faranah||Guinea|Africa/Conakry
Baikonur|Baikonur||Kazakhstan|Asia/Qostanay||BXY:Baikonur Krayniy
Moquegua|Moquegua||Peru|America/Lima
Vaasa|Ostrobothnia||Finland|Europe/Helsinki||VAA:Vaasa
Āsosa|Bīnshangul Gumuz||Ethiopia|Africa/Addis_Ababa
Dobrich|Dobrich||Bulgaria|Europe/Sofia
Bitola|Bitola||North Macedonia|Europe/Skopje
Ambovombe|Androy||Madagascar|Indian/Antananarivo
Hunedoara|Hunedoara||Romania|Europe/Bucharest
Mindelo|São Vicente||Cape Verde|Atlantic/Cape_Verde||VXE:Cesaria Evora
Ostend|Flanders||Belgium|Europe/Brussels||OST:Ostend-Bruges
Inongo|Mai-Ndombe||DR Congo|Africa/Kinshasa
Assen|Drenthe||Netherlands|Europe/Amsterdam
Bouira|Bouira||Algeria|Africa/Algiers
Hämeenlinna|Kanta-Häme||Finland|Europe/Helsinki
Sheki|Shaki City||Azerbaijan|Asia/Baku
Adrar|Adrar||Algeria|Africa/Algiers
Artemisa|Artemisa||Cuba|America/Havana
Bungoma|Bungoma||Kenya|Africa/Nairobi
Tanjung Selor|North Kalimantan||Indonesia|Asia/Makassar
Blagoevgrad|Blagoevgrad||Bulgaria|Europe/Sofia
Saraburi|Saraburi||Thailand|Asia/Bangkok
Şırnak|Şırnak||Turkey|Europe/Istanbul
Xaçmaz|Xaçmaz||Azerbaijan|Asia/Baku
Babati|Manyara||Tanzania|Africa/Dar_es_Salaam
Chaguanas|Chaguanas||Trinidad and Tobago|America/Port_of_Spain
Liepāja|Liepāja||Latvia|Europe/Riga
Zadar|Zadarska||Croatia|Europe/Zagreb||ZAD:Zadar
Oum el Bouaghi|Oum el Bouaghi||Algeria|Africa/Algiers
Târgovişte|Dâmboviţa||Romania|Europe/Bucharest
Tataouine|Tataouine||Tunisia|Africa/Tunis
Portland|Maine|ME|US|America/New_York||PWM:Portland Jetport
Seinäjoki|South Ostrobothnia||Finland|Europe/Helsinki
Trang|Trang||Thailand|Asia/Bangkok
Baní|Peravia||Dominican Republic|America/Santo_Domingo
Karlskrona|Blekinge||Sweden|Europe/Stockholm
Focșani|Vrancea||Romania|Europe/Bucharest
Napier|Hawke's Bay||New Zealand|Pacific/Auckland
Rajin|Rason||North Korea|Asia/Pyongyang
Marondera|Mashonaland East||Zimbabwe|Africa/Harare
Tissemsilt|Tissemsilt||Algeria|Africa/Algiers
Calapan|Mimaropa||Philippines|Asia/Manila
Kherson|Kherson Oblast||Ukraine|Europe/Kiev
Tatabánya|Komárom-Esztergom||Hungary|Europe/Budapest
Rovaniemi|Lapland||Finland|Europe/Helsinki||RVN:Rovaniemi
Tulcea|Tulcea||Romania|Europe/Bucharest
Ioánnina|Epirus||Greece|Europe/Athens
Sokhumi|Abkhazia||Georgia|Europe/Moscow||SUI:Vladislav Ardzinba Sukhum
Narok|Narok||Kenya|Africa/Nairobi
Salamá|Baja Verapaz||Guatemala|America/Guatemala
Belize City|Belize||Belize|America/Belize||BZE:Philip S. W. Goldson
Cheyenne|Wyoming|WY|US|America/Denver
Bazarak|Panjshir||Afghanistan|Asia/Kabul
Embu|Embu||Kenya|Africa/Nairobi
Gitega|Gitega||Burundi|Africa/Bujumbura
Haskovo|Haskovo||Bulgaria|Europe/Sofia
Bandar Seri Begawan|Brunei-Muara District||Brunei|Asia/Brunei||BWN:Brunei
Sandefjord|||Norway|Europe/Oslo||TRF:Sandefjord Torp
Kaposvár|Somogy||Hungary|Europe/Budapest
Taloqan|Takhar||Afghanistan|Asia/Kabul
Alba Iulia|Alba||Romania|Europe/Bucharest
Koulikoro|Koulikoro||Mali|Africa/Bamako
Ambanja|Diana||Madagascar|Indian/Antananarivo||NOS:Nosy Be
Kangar|Perlis||Malaysia|Asia/Kuala_Lumpur
Machakos|Machakos||Kenya|Africa/Nairobi
Magong|Taiwan||Taiwan|Asia/Taipei||MZG:Penghu Magong
Boké|Boke||Guinea|Africa/Conakry
Kanchanaburi|Kanchanaburi||Thailand|Asia/Bangkok
Bongor|Mayo-Kebbi Est||Chad|Africa/Ndjamena
Yambol|Yambol||Bulgaria|Europe/Sofia
Dédougou|Boucle du Mouhoun||Burkina Faso|Africa/Ouagadougou
Nong Khai|Nong Khai||Thailand|Asia/Bangkok
Samut Sakhon|Samut Sakhon||Thailand|Asia/Bangkok
Slatina|Olt||Romania|Europe/Bucharest
Siddharthanagar|Lumbini Province||Nepal|Asia/Kathmandu||BWA:Gautam Buddha
Mila|Mila||Algeria|Africa/Algiers
Gorno-Altaysk|Altai||Russia|Asia/Barnaul
Tetovo|Tetovo||North Macedonia|Europe/Skopje
Fredericton|New Brunswick|NB|Canada|America/Moncton
Limón|Limón||Costa Rica|America/Costa_Rica
Vaslui|Vaslui||Romania|Europe/Bucharest
Kannur|Kerala|KL|India|Asia/Kolkata||CNN:Kannur
Trnava|Trnavský kraj||Slovakia|Europe/Bratislava
Phitsanulok|Phitsanulok||Thailand|Asia/Bangkok
Berat|Berat||Albania|Europe/Tirane
Kiffa|Assaba||Mauritania|Africa/Nouakchott
Tenkodogo|Centre-Est||Burkina Faso|Africa/Ouagadougou
Zalaegerszeg|Zala||Hungary|Europe/Budapest
Bamyan|Bamyan||Afghanistan|Asia/Kabul
Moca|Espaillat||Dominican Republic|America/Santo_Domingo
Songkhla|Songkhla||Thailand|Asia/Bangkok
Kampong Cham|Kampong Cham||Cambodia|Asia/Phnom_Penh
Ngozi|Ngozi||Burundi|Africa/Bujumbura
Béja|Bājah||Tunisia|Africa/Tunis
Cayenne|Guyane||French Guiana|America/Cayenne
Karlstad|Värmland||Sweden|Europe/Stockholm
Arrecife|Canary Islands||Spain|Atlantic/Canary||ACE:César Manrique-Lanzarote
La Chorrera|Panamá Oeste||Panama|America/Panama
Gaalkacyo|Mudug||Somalia|Africa/Mogadishu
Dar Naim|Nouakchott Nord||Mauritania|Africa/Nouakchott
Anuradhapura|North Central||Sri Lanka|Asia/Colombo
Tacuarembó|Tacuarembó||Uruguay|America/Montevideo
Lokoja|Kogi||Nigeria|Africa/Lagos
Zacapa|Zacapa||Guatemala|America/Guatemala
Olbia|Sardinia||Italy|Europe/Rome||OLB:Olbia Costa Smeralda
Vejle|South Denmark||Denmark|Europe/Copenhagen
Laascaanood|Sool||Somalia|Africa/Mogadishu
Kuwait City|Al Asimah||Kuwait|Asia/Kuwait||KWI:Kuwait
Néma|Hodh Ech Chargi||Mauritania|Africa/Nouakchott
Mbale|Vihiga||Kenya|Africa/Nairobi
Mérida|Extremadura||Spain|Europe/Madrid
Békéscsaba|Bekes County||Hungary|Europe/Budapest
Ferizaj|Ferizaj||Kosovo|Europe/Belgrade
Itanagar|Arunachal Pradesh|AR|India|Asia/Kolkata
Sonsonate|Sonsonate||El Salvador|America/El_Salvador
Veliko Tŭrnovo|Veliko Tarnovo||Bulgaria|Europe/Sofia
Azua|Azua||Dominican Republic|America/Santo_Domingo
Umm Al Quwain City|Imarat Umm al Qaywayn||UAE|Asia/Dubai
As-Suwayda|As-Suwayda||Syria|Asia/Damascus
Sarpsborg|||Norway|Europe/Oslo
Goz Beida|Sila||Chad|Africa/Ndjamena
Cerro de Pasco|Pasco||Peru|America/Lima
Kamphaeng Phet|Kamphaeng Phet||Thailand|Asia/Bangkok
Comayagua|Comayagua||Honduras|America/Tegucigalpa
Carson City|Nevada|NV|US|America/Los_Angeles
Friedrichshafen|Baden-Württemberg||Germany|Europe/Berlin||FDH:Bodensee Friedrichshafen
Chaiyaphum|Chaiyaphum||Thailand|Asia/Bangkok
Uttaradit|Uttaradit||Thailand|Asia/Bangkok
Trenčín|Trenčiansky kraj||Slovakia|Europe/Bratislava
Korçë|Korçë||Albania|Europe/Tirane
San Andrés|San Andres y Providencia||Colombia|America/Bogota||ADZ:Gustavo Rojas Pinilla
Kırklareli|Kırklareli||Turkey|Europe/Istanbul
Nikšić|Opština Nikšić||Montenegro|Europe/Podgorica
Dapaong|Savanes||Togo|Africa/Lome
Invercargill|Southland||New Zealand|Pacific/Auckland
Veles|Veles||North Macedonia|Europe/Skopje
Lop Buri|Lopburi||Thailand|Asia/Bangkok
Kaffrine|Kaffrine||Senegal|Africa/Dakar
Garoowe|Nugaal||Somalia|Africa/Mogadishu
Villa Hayes|Presidente Hayes||Paraguay|America/Asuncion
Mafraq|Mafraq||Jordan|Asia/Amman
Veszprém|Veszprém||Hungary|Europe/Budapest
Xam Nua|Houaphan||Laos|Asia/Vientiane
Caacupé|Cordillera||Paraguay|America/Asuncion
Ushuaia|Tierra del Fuego||Argentina|America/Argentina/Ushuaia
Morondava|Menabe||Madagascar|Indian/Antananarivo
Potenza|Basilicate||Italy|Europe/Rome
Mocoa|Putumayo||Colombia|America/Bogota
Pul-e Khumri|Baghlan||Afghanistan|Asia/Kabul
Honiara|Honiara||Solomon Islands|Pacific/Guadalcanal||HIR:Honiara
Fier|Fier||Albania|Europe/Tirane
Kaédi|Gorgol||Mauritania|Africa/Nouakchott
Dongola|Northern State||Sudan|Africa/Khartoum
Ródos|South Aegean||Greece|Europe/Athens||RHO:Rhodes "Diagoras"
Kandi|Alibori||Benin|Africa/Porto-Novo
Melo|Cerro Largo||Uruguay|America/Montevideo
Kapenguria|West Pokot||Kenya|Africa/Nairobi
Chumphon|Chumphon||Thailand|Asia/Bangkok
Olympia|Washington|WA|US|America/Los_Angeles
Serowe|Central||Botswana|Africa/Gaborone
Shibirghan|Jowzjan||Afghanistan|Asia/Kabul
Rumonge|Rumonge||Burundi|Africa/Bujumbura
Hà Giang|||Vietnam|Asia/Bangkok
San Fernando|San Fernando||Trinidad and Tobago|America/Port_of_Spain
Beledweyne|Hiiraan||Somalia|Africa/Mogadishu
Tønsberg|||Norway|Europe/Oslo
Bossangoa|Ouham||Central African Rep.|Africa/Bangui
Ain Defla|Ain Defla||Algeria|Africa/Algiers
Pazardzhik|Pazardzhik||Bulgaria|Europe/Sofia
Zouérat|Tiris Zemmour||Mauritania|Africa/Nouakchott
Sarasota|Florida|FL|US|America/New_York||SRQ:Sarasota Bradenton
Kalasin|Kalasin||Thailand|Asia/Bangkok
Kaga-Bandoro|Nana-Grébizi||Central African Rep.|Africa/Bangui
Luang Prabang|Louangphabang||Laos|Asia/Vientiane||LPQ:Luang Phabang
Caxito|Bengo||Angola|Africa/Luanda
Jinotega|Jinotega||Nicaragua|America/Managua
San José de las Lajas|Mayabeque||Cuba|America/Havana
Jelgava|Jelgava||Latvia|Europe/Riga
Mamoudzou|Mamoudzou||Mayotte|Indian/Mayotte||DZA:Dzaoudzi Pamandzi
Odienné|Denguélé||Ivory Coast|Africa/Abidjan
Giurgiu|Giurgiu||Romania|Europe/Bucharest
Huacho|Lima region||Peru|America/Lima
Nelson|Nelson||New Zealand|Pacific/Auckland
Ajaccio|Corsica||France|Europe/Paris
Az Za'ayin|Baladiyat az Zaayin||Qatar|Asia/Qatar
Koumra|Mandoul||Chad|Africa/Ndjamena
Diffa|Diffa||Niger|Africa/Niamey
Bangassou|Mbomou||Central African Rep.|Africa/Bangui
Kavála|East Macedonia and Thrace||Greece|Europe/Athens||KVA:Kavala Alexander the Great
Chaniá|Crete||Greece|Europe/Athens||CHQ:Chania
Eger|Heves||Hungary|Europe/Budapest
Kericho|Kericho||Kenya|Africa/Nairobi
Mongo|Guéra||Chad|Africa/Ndjamena
Pensacola|Florida|FL|US|America/Chicago||PNS:Pensacola
Charikar|Parwan||Afghanistan|Asia/Kabul
El Kef|Kef||Tunisia|Africa/Tunis
Évora|Évora||Portugal|Europe/Lisbon
Suphan Buri|Suphanburi||Thailand|Asia/Bangkok
Beauvais|Hauts-de-France||France|Europe/Paris||BVA:Beauvais-Tillé airport
São Tomé|São Tomé Island||São Tomé|Africa/Sao_Tome||TMS:São Tomé
Natitingou|Atakora||Benin|Africa/Porto-Novo
Thái Bình|||Vietnam|Asia/Bangkok
Bitlis|Bitlis||Turkey|Europe/Istanbul
Swakopmund|Erongo||Namibia|Africa/Windhoek
San José del Guaviare|Guaviare||Colombia|America/Bogota
Ålesund|Møre og Romsdal||Norway|Europe/Oslo||AES:Ålesund
Lautoka|Western||Fiji|Pacific/Fiji
Pursat|Pursat||Cambodia|Asia/Phnom_Penh
Al 'Aziziyah|Al Jafarah||Libya|Africa/Tripoli
Zalău|Sălaj||Romania|Europe/Bucharest
Eilat|Southern District||Israel|Asia/Jerusalem||ETM:Ramon
Kakata|Margibi||Liberia|Africa/Monrovia
Pula|Istria||Croatia|Europe/Zagreb||PUY:Pula
Sar-e Pul|Sar-e Pol||Afghanistan|Asia/Kabul
Ta Khmau|Kandal||Cambodia|Asia/Phnom_Penh
Chake Chake|Pemba South||Tanzania|Africa/Dar_es_Salaam
Lamía|Central Greece||Greece|Europe/Athens
Jūrmala|Jūrmala||Latvia|Europe/Riga
Gjilan|Gjilan||Kosovo|Europe/Belgrade
Usulután|Usulután||El Salvador|America/El_Salvador
Sa'dah|Sadah||Yemen|Asia/Aden
Mahdia|Al Mahdīyah||Tunisia|Africa/Tunis
Saint John's|Saint John||Antigua|America/Antigua||ANU:V. C. Bird
Mikkeli|South Savo||Finland|Europe/Helsinki
Maha Sarakham|Maha Sarakham||Thailand|Asia/Bangkok
Jendouba|Jundūbah||Tunisia|Africa/Tunis
Bol|Lac||Chad|Africa/Ndjamena
Venice|Veneto||Italy|Europe/Rome|Venezia|VCE:Venice Marco Polo
Coronel Oviedo|Caaguazú||Paraguay|America/Asuncion
Gostivar|Gostivar||North Macedonia|Europe/Skopje
Whangarei|Northland||New Zealand|Pacific/Auckland
Phra Nakhon Si Ayutthaya|Phra Nakhon Si Ayutthaya||Thailand|Asia/Bangkok
Boende|Tshuapa||DR Congo|Africa/Kinshasa
Mao|Kanem||Chad|Africa/Ndjamena
Phetchabun|Phetchabun||Thailand|Asia/Bangkok
Saint Croix|Saint Croix Island||US Virgin Islands|America/St_Thomas
Skien|||Norway|Europe/Oslo
Ambatondrazaka|Alaotra Mangoro||Madagascar|Indian/Antananarivo
Bindura|Mashonaland Central||Zimbabwe|Africa/Harare
Ma'an|Ma'an||Jordan|Asia/Amman
Mochudi|Kgatleng||Botswana|Africa/Gaborone
Harrisburg|Pennsylvania|PA|US|America/New_York||MDT:Harrisburg
Jihlava|Vysočina||Czechia|Europe/Prague
Sfântu Gheorghe|Covasna||Romania|Europe/Bucharest
Moyobamba|San Martín||Peru|America/Lima
Ali Sabih|Ali Sabieh||Djibouti|Africa/Djibouti
Putrajaya|Putrajaya||Malaysia|Asia/Kuala_Lumpur
Ko Samui|Surat Thani||Thailand|Asia/Bangkok||USM:Samui
Samara|Āfar||Ethiopia|Africa/Addis_Ababa
Hpa-An|Kayin||Myanmar|Asia/Yangon
Juigalpa|Chontales||Nicaragua|America/Managua
Zaranj|Nimroz||Afghanistan|Asia/Kabul
Östersund|Jämtland||Sweden|Europe/Stockholm
Chachoengsao|Chachoengsao||Thailand|Asia/Bangkok
Ibiza|Balearic Islands||Spain|Europe/Madrid||IBZ:Ibiza
Huancavelica|Huancavelica||Peru|America/Lima
Vratsa|Vratsa||Bulgaria|Europe/Sofia
Hrazdan|Kotayk||Armenia|Asia/Yerevan
Lusambo|Sankuru||DR Congo|Africa/Lubumbashi
Gabú|Gabú||Guinea-Bissau|Africa/Bissau
Campobasso|Molise||Italy|Europe/Rome
Salekhard|Yamalo-Nenets||Russia|Asia/Yekaterinburg
Alytus|Alytus||Lithuania|Europe/Vilnius
Port of Spain|Port of Spain||Trinidad and Tobago|America/Port_of_Spain||POS:Piarco
Pejë|Pec||Kosovo|Europe/Belgrade
Viedma|Rio Negro||Argentina|America/Argentina/Salta
Impfondo|Likouala||Congo|Africa/Brazzaville
Omitama|Ibaraki||Japan|Asia/Tokyo||IBR:Ibaraki
Cojutepeque|Cuscatlán||El Salvador|America/El_Salvador
Asadabad|Kunar||Afghanistan|Asia/Kabul
Kokkola|Central Ostrobothnia||Finland|Europe/Helsinki
Mao|Valverde||Dominican Republic|America/Santo_Domingo
Shtip|Shtip||North Macedonia|Europe/Skopje
Saipan|Saipan||Northern Mariana Islands|Pacific/Saipan
Leticia|Amazonas||Colombia|America/Bogota
Puerto Francisco de Orellana|Orellana||Ecuador|America/Guayaquil
Gabrovo|Gabrovo||Bulgaria|Europe/Sofia
Concepción|Concepción||Paraguay|America/Asuncion
Tevragh Zeina|Nouakchott Ouest||Mauritania|Africa/Nouakchott
Bayburt|Bayburt||Turkey|Europe/Istanbul
Kanye|Ngwaketsi||Botswana|Africa/Gaborone
Kibuye|Western Province||Rwanda|Africa/Kigali
Ratnapura|Sabaragamuwa||Sri Lanka|Asia/Colombo
Aibak|Samangan||Afghanistan|Asia/Kabul
Ol Kalou|Nyandarua||Kenya|Africa/Nairobi
Narathiwat|Narathiwat||Thailand|Asia/Bangkok
Ouidah|Atlantique||Benin|Africa/Porto-Novo
Sidi Bouzid|Sīdī Bū Zayd||Tunisia|Africa/Tunis
Badulla|Uva||Sri Lanka|Asia/Colombo
Alajuela|Alajuela||Costa Rica|America/Costa_Rica
Montana|Montana||Bulgaria|Europe/Sofia
Palm Springs|California|CA|US|America/Los_Angeles||PSP:Palm Springs
Lokossa|Mono||Benin|Africa/Porto-Novo
Bria|Haute-Kotto||Central African Rep.|Africa/Bangui
Rwamagana|Eastern Province||Rwanda|Africa/Kigali
Mandeville|Manchester||Jamaica|America/Jamaica
Tsiroanomandidy|Bongolava||Madagascar|Indian/Antananarivo
Jawhar|Middle Shabele||Somalia|Africa/Mogadishu
San Marcos|San Marcos||Guatemala|America/Guatemala
Kyustendil|Kyustendil||Bulgaria|Europe/Sofia
Manakara|||Madagascar|Indian/Antananarivo
Charleston|West Virginia|WV|US|America/New_York
Surin|Surin||Thailand|Asia/Bangkok
Lambaréné|Moyen-Ogooué||Gabon|Africa/Libreville
Phetchaburi|Phetchaburi||Thailand|Asia/Bangkok
Mohale's Hoek|Mohaleʼs Hoek||Lesotho|Africa/Maseru
Dori|Sahel||Burkina Faso|Africa/Ouagadougou
Middelburg|Zeeland||Netherlands|Europe/Amsterdam
Antigua Guatemala|Sacatepéquez||Guatemala|America/Guatemala
Damaturu|Yobe||Nigeria|Africa/Lagos
Coyhaique|Aysén||Chile|America/Punta_Arenas
Komotiní|East Macedonia and Thrace||Greece|Europe/Athens
Tindouf|Tindouf||Algeria|Africa/Algiers
Karlovy Vary|Karlovarský kraj||Czechia|Europe/Prague
Luebo|Kasai||DR Congo|Africa/Lubumbashi
Centar Župa|Centar Zhupa||North Macedonia|Europe/Skopje
Liberia|Guanacaste||Costa Rica|America/Costa_Rica||LIR:Daniel Oduber Quirós
Sololá|Sololá||Guatemala|America/Guatemala
Santiago de Veraguas|Veraguas||Panama|America/Panama
Salcedo|Hermanas Mirabal||Dominican Republic|America/Santo_Domingo
Mafeteng|Mafeteng||Lesotho|Africa/Maseru
Bắc Kạn|||Vietnam|Asia/Bangkok
Slavonski Brod|Slavonski Brod-Posavina||Croatia|Europe/Zagreb
Homa Bay|Homa Bay||Kenya|Africa/Nairobi
Dededo|Dededo||Guam|Pacific/Guam
Port Loko|North West||Sierra Leone|Africa/Freetown
Choibalsan|East Aimak||Mongolia|Asia/Ulaanbaatar
May Pen|Clarendon||Jamaica|America/Jamaica
Si Sa Ket|Si Sa Ket||Thailand|Asia/Bangkok
Linden|Upper Demerara-Berbice||Guyana|America/Guyana
Fayzabad|Badakhshan||Afghanistan|Asia/Kabul
Bluefields|South Caribbean Coast||Nicaragua|America/Managua
Daman|Dadra and Nagar Haveli and Daman and Diu||India|Asia/Kolkata
Fenoarivo Atsinanana|Analanjirofo||Madagascar|Indian/Antananarivo
Memmingen|Bavaria||Germany|Europe/Berlin||FMM:Memmingen Allgau
Kardzhali|Kardzhali||Bulgaria|Europe/Sofia
Faya-Largeau|Borkou||Chad|Africa/Ndjamena
Concord|New Hampshire|NH|US|America/New_York
Hlotse|Leribe||Lesotho|Africa/Maseru
Lashkar Gah|Helmand||Afghanistan|Asia/Kabul
Artigas|Artigas||Uruguay|America/Montevideo
Zagora|Drâa-Tafilalet||Morocco|Africa/Casablanca||OZG:Zagora
Pattani|Pattani||Thailand|Asia/Bangkok
Farah|Farah||Afghanistan|Asia/Kabul
Hajjah|Hajjah||Yemen|Asia/Aden
Mercedes|Soriano||Uruguay|America/Montevideo
Sakété|Plateau||Benin|Africa/Porto-Novo
Phatthalung|Phatthalung||Thailand|Asia/Bangkok
Ambositra|Amoron'i Mania||Madagascar|Indian/Antananarivo
Mouila|Ngouni||Gabon|Africa/Libreville
Murang'a|Murang'A||Kenya|Africa/Nairobi
Oshakati|Oshana||Namibia|Africa/Windhoek
Bellinzona|Ticino||Switzerland|Europe/Zurich
Lamphun|Lamphun||Thailand|Asia/Bangkok
Byumba|Northern Province||Rwanda|Africa/Kigali
Lai Châu|||Vietnam|Asia/Bangkok
Balykchy|Issyk-Kul||Kyrgyzstan|Asia/Bishkek||IKU:Issyk-Kul
Jefferson City|Missouri|MO|US|America/Chicago
Famagusta|Ammochostos||Cyprus|Asia/Famagusta
Göyçay|Göyçay||Azerbaijan|Asia/Baku
Tikrit|Salah ad Din||Iraq|Asia/Baghdad
Nadi|Western||Fiji|Pacific/Fiji||NAN:Nadi
Santa Elena|Santa Elena||Ecuador|America/Guayaquil
Ohrid|Ohrid||North Macedonia|Europe/Skopje
Iten|Elegeyo-Marakwet||Kenya|Africa/Nairobi
Kapsabet|Nandi||Kenya|Africa/Nairobi
Gori|Shida Kartli||Georgia|Asia/Tbilisi
Tromsø|||Norway|Europe/Oslo||TOS:Tromsø
Ihosy|Ihorombe||Madagascar|Indian/Antananarivo
Karlovac|Karlovačka||Croatia|Europe/Zagreb
Cotuí|Sánchez Ramírez||Dominican Republic|America/Santo_Domingo
Barda|Barda||Azerbaijan|Asia/Baku
Slobozia|Ialomiţa||Romania|Europe/Bucharest
San Vicente|San Vicente||El Salvador|America/El_Salvador
Cuilapa|Santa Rosa||Guatemala|America/Guatemala
Dogbo|Kouffo||Benin|Africa/Porto-Novo
Shamkhir|Şǝmkir||Azerbaijan|Asia/Baku
Viborg|Central Jutland||Denmark|Europe/Copenhagen
Aghjabadi|Ağcabǝdi||Azerbaijan|Asia/Baku
Naryn|Naryn||Kyrgyzstan|Asia/Bishkek
Villarrica|Guairá||Paraguay|America/Asuncion
Bastia|Corsica||France|Europe/Paris||BIA:Bastia-Poretta airport
Annapolis|Maryland|MD|US|America/New_York
Edremit|Balıkesir||Turkey|Europe/Istanbul||EDO:Balıkesir Koca Seyit
Swords|Leinster||Ireland|Europe/Dublin
Ouesso|Sangha||Congo|Africa/Brazzaville
Butha-Buthe|Butha-Buthe||Lesotho|Africa/Maseru
Antsohihy|Sofia||Madagascar|Indian/Antananarivo
Mukdahan|Mukdahan||Thailand|Asia/Bangkok
Apia|Tuamasaga||Samoa|Pacific/Apia||APW:Faleolo
Alexandria|Teleorman||Romania|Europe/Bucharest
Yambio|Western Equatoria||South Sudan|Africa/Juba
Tarawa|Gilbert Islands||Kiribati|Pacific/Tarawa||TRW:Bonriki
Talas|Talas||Kyrgyzstan|Asia/Bishkek
Shamakhi|Şamaxı||Azerbaijan|Asia/Baku
Durazno|Durazno||Uruguay|America/Montevideo
Pärnu|Pärnumaa||Estonia|Europe/Tallinn
Guarda|Guarda||Portugal|Europe/Lisbon
Zugdidi|Samegrelo and Zemo Svaneti||Georgia|Asia/Tbilisi
Corfu|Ionian Islands||Greece|Europe/Athens||CFU:Corfu Ioannis Kapodistrias
Kidal|Kidal||Mali|Africa/Bamako
Massakory|Hadjer-Lamis||Chad|Africa/Ndjamena
Kish|Hormozgan||Iran|Asia/Tehran||KIH:Kish
Zacatecoluca|La Paz||El Salvador|America/El_Salvador
Mörön|Hövsgöl||Mongolia|Asia/Ulaanbaatar
Dover|Delaware|DE|US|America/New_York
Fatick|Fatick||Senegal|Africa/Dakar
Roi Et|Roi Et||Thailand|Asia/Bangkok
Bodrum|Muğla||Turkey|Europe/Istanbul||BJV:Milas Bodrum
Gümüşhane|Gümüşhane||Turkey|Europe/Istanbul
Es Senia|Oran||Algeria|Africa/Algiers||ORN:Oran Es-Sénia (Ahmed Ben Bella)
Brčko|Brčko||Bosnia|Europe/Sarajevo
Charlottetown|Prince Edward Island|PE|Canada|America/Halifax
Chinsali|Muchinga||Zambia|Africa/Lusaka
Kavadarci|Kavadarci||North Macedonia|Europe/Skopje
Nyköping|Södermanland||Sweden|Europe/Stockholm||NYO:Stockholm Skavsta
Aweil|Northern Bahr al Ghazal||South Sudan|Africa/Juba
Minas|Lavalleja||Uruguay|America/Montevideo
Phrae|Phrae||Thailand|Asia/Bangkok
Sharm el-Sheikh|South Sinai||Egypt|Africa/Cairo||SSH:Sharm El Sheikh
Kalmar|Kalmar||Sweden|Europe/Stockholm
Fribourg|Fribourg||Switzerland|Europe/Zurich
El-Tor|South Sinai||Egypt|Africa/Cairo
Zwedru|Grand Gedeh||Liberia|Africa/Monrovia
Savalou|Collines||Benin|Africa/Porto-Novo
Gisborne|Gisborne||New Zealand|Pacific/Auckland
Celje|Celje||Slovenia|Europe/Ljubljana
Kranj|Kranj||Slovenia|Europe/Ljubljana
Al Bayda|Al Bayda||Yemen|Asia/Aden
Aghdam|Ağdam||Azerbaijan|Asia/Baku
Jincheng|Fukien||Taiwan|Asia/Taipei
Muang Phônsavan|Xiangkhoang||Laos|Asia/Vientiane
Struga|Struga||North Macedonia|Europe/Skopje
Tozeur|Tawzar||Tunisia|Africa/Tunis
Ataq|Shabwah||Yemen|Asia/Aden
Falun|Dalarna||Sweden|Europe/Stockholm
Banjul|Banjul||Gambia|Africa/Banjul||BJL:Banjul
Sukhothai|Sukhothai||Thailand|Asia/Bangkok
Cibitoke|Cibitoke||Burundi|Africa/Bujumbura
Ninh Bình|||Vietnam|Asia/Bangkok
Farafangana|Atsimo-Atsinanana||Madagascar|Indian/Antananarivo
Schaffhausen|Schaffhausen||Switzerland|Europe/Zurich
Salyan|Salyan||Azerbaijan|Asia/Baku
Kozáni|West Macedonia||Greece|Europe/Athens
Florida|Florida||Uruguay|America/Montevideo
Kajaani|Kainuu||Finland|Europe/Helsinki
Marsabit|Marsabit||Kenya|Africa/Nairobi
Jalilabad|Jalilabad||Azerbaijan|Asia/Baku
Varaždin|Varaždinska||Croatia|Europe/Zagreb
Viana do Castelo|Viana do Castelo||Portugal|Europe/Lisbon
Al Qunaytirah|Quneitra||Syria|Asia/Damascus
Kukës|Kukës||Albania|Europe/Tirane
Gharyan|Jabal al Gharbi||Libya|Africa/Tripoli
Tchibanga|Nyanga||Gabon|Africa/Libreville
Hato Mayor del Rey|Hato Mayor||Dominican Republic|America/Santo_Domingo
Kep|Kep||Cambodia|Asia/Phnom_Penh
Paphos|Pafos||Cyprus|Asia/Nicosia||PFO:Paphos
Wete|Pemba North||Tanzania|Africa/Dar_es_Salaam
Port-Vila|Shefa||Vanuatu|Pacific/Efate||VLI:Bauerfield
San José de Mayo|San José||Uruguay|America/Montevideo
Phichit|Phichit||Thailand|Asia/Bangkok
Owando|Cuvette||Congo|Africa/Brazzaville
Puerto del Rosario|Canary Islands||Spain|Atlantic/Canary||FUE:Fuerteventura
Puntarenas|Puntarenas||Costa Rica|America/Costa_Rica
Rio Claro|Mayaro||Trinidad and Tobago|America/Port_of_Spain
Harper|Maryland||Liberia|Africa/Monrovia
Chur|Grisons||Switzerland|Europe/Zurich
Hillerød|Capital Region||Denmark|Europe/Copenhagen
Bragança|Bragança||Portugal|Europe/Lisbon
Loei|Loei||Thailand|Asia/Bangkok
Aosta|Aosta Valley||Italy|Europe/Rome
Victoria Falls|Matabeleland North||Zimbabwe|Africa/Harare||VFA:Victoria Falls
Tunceli|Tunceli||Turkey|Europe/Istanbul
Moussoro|Barh el Gazel||Chad|Africa/Ndjamena
La Asunción|Nueva Esparta||Venezuela|America/Caracas
Samut Songkhram|Samut Songkhram||Thailand|Asia/Bangkok
Zalinjay|Central Darfur||Sudan|Africa/Khartoum
New Amsterdam|East Berbice-Corentyne||Guyana|America/Guyana
Arima|Borough of Arima||Trinidad and Tobago|America/Port_of_Spain
Marijampolė|Marijampolė County||Lithuania|Europe/Vilnius
Garoua|North||Cameroon|Africa/Douala||GOU:Garoua
Azogues|Cañar||Ecuador|America/Guayaquil
Sinop|Sinop||Turkey|Europe/Istanbul
Vidin|Vidin||Bulgaria|Europe/Sofia
Targovishte|Targovishte||Bulgaria|Europe/Sofia
Amnat Charoen|Amnat Charoen||Thailand|Asia/Bangkok
Beja|Beja||Portugal|Europe/Lisbon
Sitten|Valais||Switzerland|Europe/Zurich
Salgótarján|Nógrád||Hungary|Europe/Budapest
Nakhon Phanom|Nakhon Phanom||Thailand|Asia/Bangkok
Satun|Satun||Thailand|Asia/Bangkok
Cahul|Cahul||Moldova|Europe/Chisinau
Miercurea-Ciuc|Harghita||Romania|Europe/Bucharest
Ungheni|Ungheni||Moldova|Europe/Chisinau
Nong Bua Lamphu|Nong Bua Lam Phu||Thailand|Asia/Bangkok
Kochani|Kochani||North Macedonia|Europe/Skopje
Imishli|İmişli||Azerbaijan|Asia/Baku
Szekszárd|Tolna||Hungary|Europe/Budapest
Ahuachapán|Ahuachapán||El Salvador|America/El_Salvador
Bodø|Nordland||Norway|Europe/Oslo||BOO:Bodø
Dipayal|Sudurpashchim Pradesh||Nepal|Asia/Kathmandu
Ocotal|Nueva Segovia||Nicaragua|America/Managua
Quthing|Quthing||Lesotho|Africa/Maseru
Zuwarah|An Nuqat al Khams||Libya|Africa/Tripoli
Nagua|María Trinidad Sánchez||Dominican Republic|America/Santo_Domingo
Ceerigaabo|Sanaag||Somalia|Africa/Mogadishu
Strumica|Strumica||North Macedonia|Europe/Skopje
L'Aquila|Abruzzo||Italy|Europe/Rome
Juticalpa|Olancho||Honduras|America/Tegucigalpa
Kayanza|Kayanza||Burundi|Africa/Bujumbura
Puerto Cabezas|North Caribbean Coast||Nicaragua|America/Managua
Mount Hagen|Western Highlands||Papua New Guinea|Pacific/Port_Moresby
Katima Mulilo|Zambezi||Namibia|Africa/Windhoek
Ubari|Wadi al Hayat||Libya|Africa/Tripoli
Biltine|Wadi Fira||Chad|Africa/Ndjamena
Prachuap Khiri Khan|Prachuap Khiri Khan||Thailand|Asia/Bangkok
Bafatá|Bafatá||Guinea-Bissau|Africa/Bissau
Otjiwarongo|Otjozondjupa||Namibia|Africa/Windhoek
Castelo Branco|Castelo Branco||Portugal|Europe/Lisbon
Neuchâtel|Neuchâtel||Switzerland|Europe/Zurich
Ziniaré|Plateau-Central||Burkina Faso|Africa/Ouagadougou
Ramotswa|South-East||Botswana|Africa/Gaborone
Kampong Speu|Kampong Speu||Cambodia|Asia/Phnom_Penh
Siaya|Siaya||Kenya|Africa/Nairobi
Koh Kong|Koh Kong||Cambodia|Asia/Phnom_Penh
Sibiti|Lékoumou||Congo|Africa/Brazzaville
Prey Veng|Prey Veng||Cambodia|Asia/Phnom_Penh
Monaco|Municipality of Monaco||Monaco|Europe/Monaco
Kapan|Syunik||Armenia|Asia/Yerevan
Pilar|Ñeembucú||Paraguay|America/Asuncion
Dikhil|Dikhil||Djibouti|Africa/Djibouti
Ventspils|Ventspils||Latvia|Europe/Riga
Sélibaby|Guidimaka||Mauritania|Africa/Nouakchott
Prachin Buri|Prachin Buri||Thailand|Asia/Bangkok
Al-'Ula|Medina Region||Saudi Arabia|Asia/Riyadh||ULH:Al-Ula
Zaqatala|Zaqatala||Azerbaijan|Asia/Baku
Colonia del Sacramento|Colonia||Uruguay|America/Montevideo
Fajardo|Fajardo||Puerto Rico|America/Puerto_Rico
Helena|Montana|MT|US|America/Denver
Rumbek|Lakes||South Sudan|Africa/Juba
Chachapoyas|Amazonas||Peru|America/Lima
Nyanza|Southern Province||Rwanda|Africa/Kigali
Manouba|Manouba||Tunisia|Africa/Tunis
Sibut|Kémo||Central African Rep.|Africa/Bangui
Nola|Sangha-Mbaéré||Central African Rep.|Africa/Bangui
Juneau|Alaska|AK|US|America/Juneau
Sédhiou|Sédhiou||Senegal|Africa/Dakar
Maralal|Samburu||Kenya|Africa/Nairobi
Siliana|Silyānah||Tunisia|Africa/Tunis
Krabi|Krabi||Thailand|Asia/Bangkok||KBV:Krabi
Kuala Belait|Belait||Brunei|Asia/Brunei
Atar|Adrar||Mauritania|Africa/Nouakchott
Kičevo|Kichevo||North Macedonia|Europe/Skopje
Šibenik|Šibensko-Kniniska||Croatia|Europe/Zagreb
Myrtle Beach|South Carolina|SC|US|America/New_York||MYR:Myrtle Beach
Bubanza|Bubanza||Burundi|Africa/Bujumbura
Bayanhongor|Bayanhongor||Mongolia|Asia/Ulaanbaatar
Arendal|Agder||Norway|Europe/Oslo
Baalbek|Baalbek-Hermel||Lebanon|Asia/Beirut
Koulamoutou|Ogooué-Lolo||Gabon|Africa/Libreville
Tillabéri|Tillabéri||Niger|Africa/Niamey
Smolyan|Smolyan||Bulgaria|Europe/Sofia
Sabirabad|Sabirabad||Azerbaijan|Asia/Baku
Zug|Zug||Switzerland|Europe/Zurich
Khorugh|Gorno-Badakhshan||Tajikistan|Asia/Dushanbe
Murzuk|Murzuq||Libya|Africa/Tripoli
Kuah|Kedah||Malaysia|Asia/Kuala_Lumpur||LGK:Langkawi
Ulaangom|Uvs||Mongolia|Asia/Hovd
Nili|Daykundi||Afghanistan|Asia/Kabul
Kédougou|Kédougou||Senegal|Africa/Dakar
Kerugoya|Kirinyaga||Kenya|Africa/Nairobi
Rivas|Rivas||Nicaragua|America/Managua
Suong|Tboung Khmum||Cambodia|Asia/Phnom_Penh
Oranjestad|||Aruba|America/Aruba||AUA:Queen Beatrix
Ati|Batha||Chad|Africa/Ndjamena
Mitú|Vaupés||Colombia|America/Bogota
Bregenz|Vorarlberg||Austria|Europe/Vienna
Blenheim|Marlborough||New Zealand|Pacific/Auckland
Khovd|Hovd||Mongolia|Asia/Hovd
Amdjarass|Ennedi-Est||Chad|Africa/Ndjamena
Armavir|Armavir||Armenia|Asia/Yerevan
Jinotepe|Carazo||Nicaragua|America/Managua
Silistra|Silistra||Bulgaria|Europe/Sofia
Hamar|Innlandet||Norway|Europe/Oslo
Arvayheer|Övörhangay||Mongolia|Asia/Ulaanbaatar
Santarém|Santarém||Portugal|Europe/Lisbon
George Town|George Town||Cayman Islands|America/Cayman||GCM:Owen Roberts
Vega Baja|Vega Baja||Puerto Rico|America/Puerto_Rico
Maó|Balearic Islands||Spain|Europe/Madrid||MAH:Menorca
Kitui|Kitui||Kenya|Africa/Nairobi
Boaco|Boaco||Nicaragua|America/Managua
Lillehammer|Innlandet||Norway|Europe/Oslo
Kasaali|Central Region||Uganda|Africa/Kampala
Boumerdas|Boumerdes||Algeria|Africa/Algiers
Razgrad|Razgrad||Bulgaria|Europe/Sofia
Anew|Ahal||Turkmenistan|Asia/Ashgabat
Manga|Centre-Sud||Burkina Faso|Africa/Ouagadougou
Kurunegala|North Western||Sri Lanka|Asia/Colombo
Sa Kaeo|Sa Kaeo||Thailand|Asia/Bangkok
Nalut|Nalut||Libya|Africa/Tripoli
Ölgii|Bayan-Ölgiy||Mongolia|Asia/Hovd
Frankfort|Kentucky|KY|US|America/New_York
Mytilene|North Aegean||Greece|Europe/Athens
Buri Ram|Buriram||Thailand|Asia/Bangkok
Whitehorse|Yukon|YT|Canada|America/Whitehorse
Popondetta|Northern Province||Papua New Guinea|Pacific/Port_Moresby
Ayoun El Atrous|Hodh El Gharbi||Mauritania|Africa/Nouakchott
Lipkovo|Lipkovo||North Macedonia|Europe/Skopje
Cataño|Cataño||Puerto Rico|America/Puerto_Rico
Saint Helier|St Helier||Jersey|Europe/Jersey
Labasa|Northern||Fiji|Pacific/Fiji
Lovech|Lovech||Bulgaria|Europe/Sofia
Sisak|Sisačko-Moslavačka||Croatia|Europe/Zagreb
Santa Rosa de Copán|Copán||Honduras|America/Tegucigalpa
Batken|Batken||Kyrgyzstan|Asia/Bishkek
Matam|Matam||Senegal|Africa/Dakar
Sofifi|North Maluku||Indonesia|Asia/Jayapura
Ismayilli|İsmayıllı||Azerbaijan|Asia/Baku
Maevatanana|Betsiboka||Madagascar|Indian/Antananarivo
Soroca|Raionul Soroca||Moldova|Europe/Chisinau
Madang|Madang||Papua New Guinea|Pacific/Port_Moresby
Teyateyaneng|Berea||Lesotho|Africa/Maseru
Laï|Tandjilé||Chad|Africa/Ndjamena
Ndélé|Bamingui-Bangoran||Central African Rep.|Africa/Bangui
Jarash|Jerash||Jordan|Asia/Amman
Dubrovnik|Dubrovačko-Neretvanska||Croatia|Europe/Zagreb||DBV:Dubrovnik Ruđer Bošković
Freeport|Freeport||Bahamas|America/Nassau||FPO:Grand Bahama
La Unión|La Unión||El Salvador|America/El_Salvador
Rocha|Rocha||Uruguay|America/Montevideo
Bor|Jonglei||South Sudan|Africa/Juba
Kyrenia|Keryneia||Cyprus|Asia/Famagusta
Gwanda|Matabeleland South||Zimbabwe|Africa/Harare
Cartago|Cartago||Costa Rica|America/Costa_Rica
Cobija|Pando||Bolivia|America/La_Paz
Trípoli|Peloponnese||Greece|Europe/Athens
Gibraltar|||Gibraltar|Europe/Gibraltar||GIB:Gibraltar
Al Wakrah|Al Wakrah||Qatar|Asia/Qatar
Rēzekne|Rēzekne||Latvia|Europe/Riga
Papeete|Îles du Vent||French Polynesia|Pacific/Tahiti||PPT:Fa'a'ā
Matoury|Guyane||French Guiana|America/Cayenne||CAY:Cayenne – Félix Eboué
Kahului|Hawaii|HI|US|Pacific/Honolulu||OGG:Kahului
Rawson|Chubut||Argentina|America/Argentina/Catamarca
Moutsamoudou|Anjouan||Comoros|Indian/Comoro
Kebili|Qibilī||Tunisia|Africa/Tunis
Fray Bentos|Río Negro||Uruguay|America/Montevideo
Kokopo|East New Britain||Papua New Guinea|Pacific/Port_Moresby
Mendi|Southern Highlands||Papua New Guinea|Pacific/Port_Moresby
Douglas|Douglas||Isle of Man|Europe/Isle_of_Man||IOM:Isle of Man
Siyazan|Siyǝzǝn||Azerbaijan|Asia/Baku
Treinta y Tres|Treinta y Tres||Uruguay|America/Montevideo
Artvin|Artvin||Turkey|Europe/Istanbul
Koper|Koper-Capodistria||Slovenia|Europe/Ljubljana
Frauenfeld|Thurgau||Switzerland|Europe/Zurich
Qacha's Nek|Qachaʼs Nek||Lesotho|Africa/Maseru
Zhongxing|Taiwan||Taiwan|Asia/Taipei
At Tafilah|Tafielah||Jordan|Asia/Amman
Zelino|Zhelino||North Macedonia|Europe/Skopje
Majuro|Majuro Atoll||Marshall Islands|Pacific/Majuro||MAJ:Marshall Islands
Utena|Utena||Lithuania|Europe/Vilnius
Lamu|Lamu||Kenya|Africa/Nairobi
Diego Martin|Diego Martin||Trinidad and Tobago|America/Port_of_Spain
Ibra'|Northeastern Governorate||Oman|Asia/Muscat
La Guaira|Vargas||Venezuela|America/Caracas
Gros Islet|Gros-Islet||Saint Lucia|America/St_Lucia
Fuzuli|Füzuli||Azerbaijan|Asia/Baku
Härnösand|Västernorrland||Sweden|Europe/Stockholm
Qeshm|Hormozgan||Iran|Asia/Tehran||GSM:Qeshm
Stung Treng|Stung Treng||Cambodia|Asia/Phnom_Penh
Muang Xay|Oudômxai||Laos|Asia/Vientiane
Radovis|Radovish||North Macedonia|Europe/Skopje
Hakha|Chin||Myanmar|Asia/Yangon
Orhei|Orhei||Moldova|Europe/Chisinau
Puyo|Pastaza||Ecuador|America/Guayaquil
Dalandzadgad|Ömnögovĭ||Mongolia|Asia/Ulaanbaatar
Guastatoya|El Progreso||Guatemala|America/Guatemala
Ebebiyin|Kié-Ntem||Equatorial Guinea|Africa/Malabo
Makokou|Ogooué-Ivindo||Gabon|Africa/Libreville
Kajiado|Kajiado||Kenya|Africa/Nairobi
Nan|Nan||Thailand|Asia/Bangkok
Kabarnet|Baringo||Kenya|Africa/Nairobi
Ranong|Ranong||Thailand|Asia/Bangkok
Pathum Thani|Pathum Thani||Thailand|Asia/Bangkok
Kingstown|Saint George||St. Vincent|America/St_Vincent||SVD:Argyle
Espargos|Sal||Cape Verde|Atlantic/Cape_Verde||SID:Amílcar Cabral
Nyamira|Nyamira||Kenya|Africa/Nairobi
Vị Thanh|||Vietnam|Asia/Ho_Chi_Minh
Novo Mesto|Novo Mesto||Slovenia|Europe/Ljubljana
Hun|Al Jufrah||Libya|Africa/Tripoli
Bjelovar|Bjelovarsko-Bilogorska||Croatia|Europe/Zagreb
Tbeng Meanchey|Preah Vihear||Cambodia|Asia/Phnom_Penh
Velenje|Velenje||Slovenia|Europe/Ljubljana
Al Jahra'|Al Jahra||Kuwait|Asia/Kuwait
Nueva Loja|Sucumbios||Ecuador|America/Guayaquil
Canelones|Canelones||Uruguay|America/Montevideo
Tak|Tak||Thailand|Asia/Bangkok
Caazapá|Caazapá||Paraguay|America/Asuncion
Svay Rieng|Svay Rieng||Cambodia|Asia/Phnom_Penh
Providenciales|||Turks and Caicos|America/Grand_Turk||PLS:Providenciales
Macas|Morona-Santiago||Ecuador|America/Guayaquil
Maintirano|Melaky||Madagascar|Indian/Antananarivo
Santa Cruz de El Seibo|El Seíbo||Dominican Republic|America/Santo_Domingo
Damongo|Savannah||Ghana|Africa/Accra
Ağdaş|Ağdaş||Azerbaijan|Asia/Baku
Gjirokastër|Gjirokastër||Albania|Europe/Tirane
Visby|Gotland||Sweden|Europe/Stockholm||VBY:Visby
Lahij|Lahij||Yemen|Asia/Aden
Divichibazar|Shabran||Azerbaijan|Asia/Baku
Sisophon|Banteay Meanchey||Cambodia|Asia/Phnom_Penh
Hacıqabul|Hacıqabul||Azerbaijan|Asia/Baku
Massawa|Northern Red Sea||Eritrea|Africa/Asmara
Tearce|Tearce||North Macedonia|Europe/Skopje
Voinjama|Lofa||Liberia|Africa/Monrovia
Keetmanshoop|Karas||Namibia|Africa/Windhoek
Ardahan|Ardahan||Turkey|Europe/Istanbul
Comrat|Găgăuzia||Moldova|Europe/Chisinau
Trinidad|Flores||Uruguay|America/Montevideo
Victoria|English River||Seychelles|Indian/Mahe||SEZ:Seychelles
Edineţ|Raionul Edineţ||Moldova|Europe/Chisinau
Valmiera|Valmiera||Latvia|Europe/Riga
Artashat|Ararat||Armenia|Asia/Yerevan
Ogre|Ogre||Latvia|Europe/Riga
Undurkhaan|Hentiy||Mongolia|Asia/Ulaanbaatar
Sühbaatar|Selenge||Mongolia|Asia/Ulaanbaatar
Kampot|Kampot||Cambodia|Asia/Phnom_Penh
Gobabis|Omaheke||Namibia|Africa/Windhoek
Dambai|Oti||Ghana|Africa/Accra
Molde|Møre og Romsdal||Norway|Europe/Oslo
Quba|Quba||Azerbaijan|Asia/Baku
Nuku'alofa|Tongatapu||Tonga|Pacific/Tongatapu||TBU:Fua'amotu
Tsirang|Chirang||Bhutan|Asia/Thimphu
Portalegre|Portalegre||Portugal|Europe/Lisbon
Barceloneta|Barceloneta||Puerto Rico|America/Puerto_Rico
Aghsu|Ağsu||Azerbaijan|Asia/Baku
Koprivnica|Koprivničko-Križevačka||Croatia|Europe/Zagreb
Vukovar|Vukovar-Sirmium||Croatia|Europe/Zagreb
Uthai Thani|Uthai Thani||Thailand|Asia/Bangkok
Guaranda|Bolívar||Ecuador|America/Guayaquil
Dhankuta|Province 1||Nepal|Asia/Kathmandu
Tubmanburg|Bomi||Liberia|Africa/Monrovia
Maliana|Bobonaro||Timor-Leste|Asia/Dili
Pakxan|Bolikhamsai||Laos|Asia/Vientiane
Heredia|Heredia||Costa Rica|America/Costa_Rica
Sankt Pölten|Lower Austria||Austria|Europe/Vienna
Mbaïki|Lobaye||Central African Rep.|Africa/Bangui
Goaso|Ahafo||Ghana|Africa/Accra
Căuşeni|Căuşeni||Moldova|Europe/Chisinau
Karak City|Karak||Jordan|Asia/Amman
Yasothon|Yasothon||Thailand|Asia/Bangkok
Tsetserleg|Arhangay||Mongolia|Asia/Ulaanbaatar
Trat|Trat||Thailand|Asia/Bangkok
Guayama|Guayama||Puerto Rico|America/Puerto_Rico
Suai|Cova Lima||Timor-Leste|Asia/Dili
Aarau|Aargau||Switzerland|Europe/Zurich
Punakha|Punakha||Bhutan|Asia/Thimphu
Nakhon Nayok|Nakhon Nayok||Thailand|Asia/Bangkok
Assab|Southern Red Sea||Eritrea|Africa/Asmara
Assomada|Santa Catarina||Cape Verde|Atlantic/Cape_Verde
Telsiai|Telsiai||Lithuania|Europe/Vilnius
Taurage|Tauragė County||Lithuania|Europe/Vilnius
San José de Ocoa|San José de Ocoa||Dominican Republic|America/Santo_Domingo
Phayao|Phayao||Thailand|Asia/Bangkok
Jēkabpils|Jēkabpils Municipality||Latvia|Europe/Riga
Laventille|San Juan/Laventille||Trinidad and Tobago|America/Port_of_Spain
Harstad|||Norway|Europe/Oslo||EVE:Harstad Narvik
Puerto Carreño|Vichada||Colombia|America/Bogota
Hola|Tana River||Kenya|Africa/Nairobi
Kriva Palanka|Kriva Palanka||North Macedonia|Europe/Skopje
Gazakh|Qazax||Azerbaijan|Asia/Baku
Zaghouan|Zaghwān||Tunisia|Africa/Tunis
Qaisumah|Eastern Province||Saudi Arabia|Asia/Riyadh||AQI:Qaisumah–Hafar Al-Batin
Bozoum|Ouham-Pendé||Central African Rep.|Africa/Bangui
Gevgelija|Gevgelija||North Macedonia|Europe/Skopje
Ariel|Judea and Samaria Area||Israel|Asia/Jerusalem
Flores|Petén||Guatemala|America/Guatemala
Andorra la Vella|Andorra la Vella||Andorra|Europe/Andorra
Tartar|Tǝrtǝr||Azerbaijan|Asia/Baku
Humacao|Humacao||Puerto Rico|America/Puerto_Rico
Sensuntepeque|Cabañas||El Salvador|America/El_Salvador
Yellowknife|Northwest Territories|NT|Canada|America/Edmonton
Somoto|Madriz||Nicaragua|America/Managua
Saatlı|Saatlı||Azerbaijan|Asia/Baku
Yauco|Yauco||Puerto Rico|America/Puerto_Rico
Nueva Gerona|Isla de la Juventud||Cuba|America/Havana
Greenville|Sinoe||Liberia|Africa/Monrovia
Sekong|Xékong||Laos|Asia/Vientiane
Ponta Delgada|Azores||Portugal|Atlantic/Azores||PDL:João Paulo II
Torit|Eastern Equatoria||South Sudan|Africa/Juba
Sing Buri|Sing Buri||Thailand|Asia/Bangkok
Castries|Castries||Saint Lucia|America/St_Lucia
Charlotte Amalie|Saint Thomas Island||US Virgin Islands|America/St_Thomas||STT:Cyril E. King
Kratié|Kratie||Cambodia|Asia/Phnom_Penh
Kampong Thom|Kampong Thom||Cambodia|Asia/Phnom_Penh
Richmond|Tasman||New Zealand|Pacific/Auckland
Filadelfia|Boquerón||Paraguay|America/Asuncion
Saynshand|East Gobi Aymag||Mongolia|Asia/Ulaanbaatar
Zinjibar|Abyan||Yemen|Asia/Aden
Telavi|Kakheti||Georgia|Asia/Tbilisi
Goygol|Goygol Rayon||Azerbaijan|Asia/Baku
Jericho|West Bank||Palestine|Asia/Hebron
Wote|Makueni||Kenya|Africa/Nairobi
Herceg Novi|Herceg Novi||Montenegro|Europe/Podgorica
Tadjoura|Tadjourah||Djibouti|Africa/Djibouti
Ijevan|Tavush||Armenia|Asia/Yerevan
Pljevlja|Pljevlja||Montenegro|Europe/Podgorica
Shusha|Shusha||Azerbaijan|Asia/Baku
Chalatenango|Chalatenango||El Salvador|America/El_Salvador
Dalaman|Muğla||Turkey|Europe/Istanbul||DLM:Dalaman
Kos|South Aegean||Greece|Europe/Athens||KGS:Kos "Ippokratis"
Strășeni|Strășeni||Moldova|Europe/Chisinau
Akureyri|Northeast||Iceland|Atlantic/Reykjavik||AEY:Akureyri
Aleg|Brakna||Mauritania|Africa/Nouakchott
Tutong|Tutong||Brunei|Asia/Brunei
Mārupe|Mārupe||Latvia|Europe/Riga
Kyurdarmir|Kürdǝmir||Azerbaijan|Asia/Baku
Point Fortin|Point Fortin||Trinidad and Tobago|America/Port_of_Spain
Ghanzi|Ghanzi||Botswana|Africa/Gaborone
Likisá|Liquiçá||Timor-Leste|Asia/Dili
Al Khawr|Al Khor||Qatar|Asia/Qatar
Gavar|Gegharkunik||Armenia|Asia/Yerevan
Augusta|Maine|ME|US|America/New_York
Kimbe|West New Britain||Papua New Guinea|Pacific/Port_Moresby
Jwaneng|Jwaneng||Botswana|Africa/Gaborone
Lezhë|Lezhë||Albania|Europe/Tirane
Samraong|Ŏtâr Méanchey||Cambodia|Asia/Phnom_Penh
Neiba|Baoruco||Dominican Republic|America/Santo_Domingo
Neftçala|Neftçala||Azerbaijan|Asia/Baku
Whakatane|Bay of Plenty||New Zealand|Pacific/Auckland
Hinche|Centre||Haiti|America/Port-au-Prince
Half Way Tree|St. Andrew||Jamaica|America/Jamaica
Goroka|Eastern Highlands||Papua New Guinea|Pacific/Port_Moresby
Cayey|Cayey||Puerto Rico|America/Puerto_Rico
Al Hazm|Al Jawf||Yemen|Asia/Aden
Tulum|Quintana Roo||Mexico|America/Cancun||TQO:Felipe Carrillo Puerto Tulum
Wewak|East Sepik||Papua New Guinea|Pacific/Port_Moresby
Lelydorp|Wanica||Suriname|America/Paramaribo
Palanga|Klaipėda County||Lithuania|Europe/Vilnius||PLQ:Palanga
Baruun-Urt|Sühbaatar||Mongolia|Asia/Ulaanbaatar
Pushkino|Bilǝsuvar||Azerbaijan|Asia/Baku
Koungou|Koungou||Mayotte|Indian/Mayotte
Nar'yan-Mar|Nenets||Russia|Europe/Moscow
Budva|Budva||Montenegro|Europe/Podgorica
Khasab|Musandam||Oman|Asia/Muscat
Sanniquellie|Nimba||Liberia|Africa/Monrovia
Pailin|Pailin||Cambodia|Asia/Phnom_Penh
Leer|Unity||South Sudan|Africa/Juba
Salaspils|Salaspils||Latvia|Europe/Riga
Mendefera|Debub||Eritrea|Africa/Asmara
Tunapuna|Tunapuna/Piarco||Trinidad and Tobago|America/Port_of_Spain
Bar|Bar||Montenegro|Europe/Podgorica
Centre de Flacq|Flacq||Mauritius|Indian/Mauritius
Altai|Govĭ-Altay||Mongolia|Asia/Hovd
Ashtarak|Aragatsotn||Armenia|Asia/Yerevan
La Paz|La Paz||Honduras|America/Tegucigalpa
Arta|Arta||Djibouti|Africa/Djibouti
Bu'aale|Middle Juba||Somalia|Africa/Mogadishu
Akhaltsikhe|Samtskhe-Javakheti||Georgia|Asia/Tbilisi
Nalerigu|North East||Ghana|Africa/Accra
Viljandi|Viljandimaa||Estonia|Europe/Tallinn
Aileu|Aileu||Timor-Leste|Asia/Dili
Bulgan|Bulgan||Mongolia|Asia/Ulaanbaatar
Mehtar Lam|Laghman||Afghanistan|Asia/Kabul
Tonj|Warrap||South Sudan|Africa/Juba
Loikaw|Kayah||Myanmar|Asia/Yangon
Fomboni|Mohéli||Comoros|Indian/Comoro
Fada|Ennedi-Ouest||Chad|Africa/Ndjamena
Lospalos|Lautém||Timor-Leste|Asia/Dili
Tena|Napo||Ecuador|America/Guayaquil
Dutse|Jigawa||Nigeria|Africa/Lagos
Kiruna|Norrbotten||Sweden|Europe/Stockholm||KRN:Kiruna
San Fernando de Monte Cristi|Monte Cristi||Dominican Republic|America/Santo_Domingo
Vila Real|Vila Real||Portugal|Europe/Lisbon
Scarborough|Tobago||Trinidad and Tobago|America/Port_of_Spain||TAB:A.N.R. Robinson
Banlung|Ratanakiri||Cambodia|Asia/Phnom_Penh
Dzuunmod|Central Aimak||Mongolia|Asia/Ulaanbaatar
Hînceşti|Hînceşti||Moldova|Europe/Chisinau
Požega|Požeško-Slavonska||Croatia|Europe/Zagreb
Ma'rib|Ma'rib||Yemen|Asia/Aden
Solothurn|Solothurn||Switzerland|Europe/Zurich
Thaba-Tseka|Thaba-Tseka||Lesotho|Africa/Maseru
Floreşti|Floreşti||Moldova|Europe/Chisinau
San Juan Bautista|Misiones||Paraguay|America/Asuncion
Roseau|Saint George||Dominica|America/Dominica
Savanna-la-Mar|Westmoreland||Jamaica|America/Jamaica
Saint Peter Port|St Peter Port||Guernsey|Europe/Guernsey
Dajabón|Dajabón||Dominican Republic|America/Santo_Domingo
San Ignacio de Sabaneta|Santiago Rodríguez||Dominican Republic|America/Santo_Domingo
Kargil|Ladakh||India|Asia/Kolkata
Uliastay|Dzabkhan||Mongolia|Asia/Hovd
Penonomé|Coclé||Panama|America/Panama
Tukums|Tukuma novads||Latvia|Europe/Riga
San Francisco|Morazán||El Salvador|America/El_Salvador
Manatí|Manatí||Puerto Rico|America/Puerto_Rico
Drochia|Drochia||Moldova|Europe/Chisinau
Aguadilla|Aguadilla||Puerto Rico|America/Puerto_Rico
Qusar|Qusar||Azerbaijan|Asia/Baku
Baukau|Baucau||Timor-Leste|Asia/Dili
Sangre Grande|Sangre Grande||Trinidad and Tobago|America/Port_of_Spain
Karusi|Gitega||Burundi|Africa/Bujumbura
Keflavík|Southern Peninsula||Iceland|Atlantic/Reykjavik
Barentu|Gash-Barka||Eritrea|Africa/Asmara
Rosso|Trarza||Mauritania|Africa/Nouakchott
les Escaldes|Escaldes-Engordany||Andorra|Europe/Andorra
Akjoujt|Inchiri||Mauritania|Africa/Nouakchott
Yoro|Yoro||Honduras|America/Tegucigalpa
Herisau|Appenzell Ausserrhoden||Switzerland|Europe/Zurich
Ujar|Ucar||Azerbaijan|Asia/Baku
Anadyr|Chukotka||Russia|Asia/Anadyr
Beylagan|Beyləqan||Azerbaijan|Asia/Baku
Monte Plata|Monte Plata||Dominican Republic|America/Santo_Domingo
Kirundo|Kirundo||Burundi|Africa/Bujumbura
Chai Nat|Chai Nat||Thailand|Asia/Bangkok
Obock|Obock||Djibouti|Africa/Djibouti
Bijelo Polje|Bijelo Polje||Montenegro|Europe/Podgorica
Djambala|Plateaux||Congo|Africa/Brazzaville
Dzaoudzi|Dzaoudzi||Mayotte|Indian/Mayotte
West Bay|West Bay||Cayman Islands|America/Cayman
Port Hedland|Western Australia|WA|Australia|Australia/Perth||PHE:Port Hedland
Orange Walk|Orange Walk||Belize|America/Belize
Zamora|Zamora-Chinchipe||Ecuador|America/Guayaquil
Daru|Western Province||Papua New Guinea|Pacific/Port_Moresby
Astara|Astara||Azerbaijan|Asia/Baku
Pointe-à-Pitre|Guadeloupe||Guadeloupe|America/Guadeloupe||PTP:Maryse Condé
Schwyz|Schwyz||Switzerland|Europe/Zurich
Tipasa|Tipaza||Algeria|Africa/Algiers
Cetinje|Cetinje||Montenegro|Europe/Podgorica
Santa Bárbara|Santa Bárbara||Honduras|America/Tegucigalpa
Čakovec|Međimurska||Croatia|Europe/Zagreb
Cēsis|Cēsu Rajons||Latvia|Europe/Riga
Ebaye|Kwajalein Atoll||Marshall Islands|Pacific/Kwajalein
San Jose|Tinian||Northern Mariana Islands|Pacific/Saipan
Mamuju|West Sulawesi||Indonesia|Asia/Makassar
Fayroz Koh|Ghowr||Afghanistan|Asia/Kabul
Rakvere|Lääne-Virumaa||Estonia|Europe/Tallinn
Ialoveni|Ialoveni||Moldova|Europe/Chisinau
Muyinga|Muyinga||Burundi|Africa/Bujumbura
Bodden Town|Bodden Town||Cayman Islands|America/Cayman
Belokany|Balakǝn||Azerbaijan|Asia/Baku
Nuuk|Sermersooq||Greenland|America/Nuuk||GOH:Nuuk
Mariental|Hardap||Namibia|Africa/Windhoek
Ad Dali'|Ad Dali||Yemen|Asia/Aden
Loreto|Baja California Sur||Mexico|America/Mazatlan||LTO:Loreto
Peshkopi|Dibër||Albania|Europe/Tirane
Brokopondo|Brokopondo||Suriname|America/Paramaribo
Broome|Western Australia|WA|Australia|Australia/Perth||BME:Broome
Ghat|Ghat||Libya|Africa/Tripoli
Naama|Naama||Algeria|Africa/Algiers
Sîngerei|Sîngerei||Moldova|Europe/Chisinau
Makamba|Makamba||Burundi|Africa/Bujumbura
Gadabay|Gǝdǝbǝy||Azerbaijan|Asia/Baku
Kavieng|New Ireland||Papua New Guinea|Pacific/Port_Moresby
Mokhotlong|Mokhotlong||Lesotho|Africa/Maseru
Obo|Haut-Mbomou||Central African Rep.|Africa/Bangui
Port Antonio|Portland||Jamaica|America/Jamaica
Basse Santa Su|Upper River||Gambia|Africa/Banjul
Fălești|Fălești||Moldova|Europe/Chisinau
Leova|Leova||Moldova|Europe/Chisinau
Maridi|Western Equatoria||South Sudan|Africa/Juba
Pierre|South Dakota|SD|US|America/Chicago
Ménaka|Ménaka||Mali|Africa/Bamako
Călăraşi|Călăraşi||Moldova|Europe/Chisinau
Koror|Koror||Palau|Pacific/Palau||ROR:Roman Tmetuchl
Ozurgeti|Guria||Georgia|Asia/Tbilisi
Nacaome|Valle||Honduras|America/Tegucigalpa
Miarinarivo|Itasy||Madagascar|Indian/Antananarivo
Pemagatshel|Pemagatshel||Bhutan|Asia/Thimphu
Weno|Chuuk||Micronesia|Pacific/Chuuk||TKK:Chuuk
Ang Thong|Ang Thong||Thailand|Asia/Bangkok
Saint Ann's Bay|St Ann||Jamaica|America/Jamaica
Taraclia|Taraclia||Moldova|Europe/Chisinau
Sainyabuli|Xiagnabouli||Laos|Asia/Vientiane
Phôngsali|Phôngsali||Laos|Asia/Vientiane
Virovitica|Virovitičk-Podravska||Croatia|Europe/Zagreb
Tarrafal|Tarrafal||Cape Verde|Atlantic/Cape_Verde
Tidjikja|Tagant||Mauritania|Africa/Nouakchott
Río Grande|Río Grande||Puerto Rico|America/Puerto_Rico
San Carlos|Río San Juan||Nicaragua|America/Managua
Luganville|Sanma||Vanuatu|Pacific/Efate
Belmopan|Cayo||Belize|America/Belize
Avarua|Rarotonga||Cook Islands|Pacific/Rarotonga||RAR:Rarotonga
El Tarf|El Tarf||Algeria|Africa/Algiers
Pul-e 'Alam|Logar||Afghanistan|Asia/Kabul
Tórshavn|Streymoy||Faroe Islands|Atlantic/Faroe||FAE:Vágar
Dorado|Dorado||Puerto Rico|America/Puerto_Rico
Steinkjer|Trøndelag||Norway|Europe/Oslo
Rumuruti|Laikipia||Kenya|Africa/Nairobi
Castlebar|Connaught||Ireland|Europe/Dublin||NOC:Ireland West Knock
Illizi|Illizi||Algeria|Africa/Algiers
Basseterre|Saint George Basseterre||St. Kitts and Nevis|America/St_Kitts||SKB:Robert L. Bradshaw
Rîşcani|Rîşcani||Moldova|Europe/Chisinau
Liestal|Basel-Landschaft||Switzerland|Europe/Zurich
Nieuw Nickerie|Nickerie||Suriname|America/Paramaribo
West End|West Grand Bahama||Bahamas|America/Nassau
Kuressaare|Saare||Estonia|Europe/Tallinn
Delémont|Jura||Switzerland|Europe/Zurich
Garbahaarrey|Gedo||Somalia|Africa/Mogadishu
Tovuz|Tovuz||Azerbaijan|Asia/Baku
Rose Belle|Grand Port||Mauritius|Indian/Mauritius
Dennery|Dennery||Saint Lucia|America/St_Lucia
Isabela|Isabela||Puerto Rico|America/Puerto_Rico
Ban Houayxay|Bokeo||Laos|Asia/Vientiane
Xuddur|Bakool||Somalia|Africa/Mogadishu
Cimişlia|Cimişlia||Moldova|Europe/Chisinau
Anna Regina|Pomeroon-Supenaam||Guyana|America/Guyana
Glarus|Glarus||Switzerland|Europe/Zurich
Kinkala|Pool||Congo|Africa/Brazzaville
Võru|Võrumaa||Estonia|Europe/Tallinn
Mandalgovi|Middle Govĭ||Mongolia|Asia/Ulaanbaatar
Peñal|Penal/Debe||Trinidad and Tobago|America/Port_of_Spain
Aghstafa|Ağstafa||Azerbaijan|Asia/Baku
Qalat|Zabul||Afghanistan|Asia/Kabul
Comendador|Elías Piña||Dominican Republic|America/Santo_Domingo
San Germán|San Germán||Puerto Rico|America/Puerto_Rico
Vega Alta|Vega Alta||Puerto Rico|America/Puerto_Rico
Ainaro|Ainaro||Timor-Leste|Asia/Dili
Qax|Qax||Azerbaijan|Asia/Baku
Colchani|Potosí||Bolivia|America/La_Paz||UYU:Joya Andina
Kailua-Kona|Hawaii|HI|US|Pacific/Honolulu||KOA:Ellison Onizuka Kona at Keāhole
Coamo|Coamo||Puerto Rico|America/Puerto_Rico
Hormigueros|Hormigueros||Puerto Rico|America/Puerto_Rico
Qabala|Qǝbǝlǝ||Azerbaijan|Asia/Baku
Valga|Valgamaa||Estonia|Europe/Tallinn
Bomet|Bomet||Kenya|Africa/Nairobi
Ewo|Cuvette-Ouest||Congo|Africa/Brazzaville
Nisporeni|Nisporeni||Moldova|Europe/Chisinau
Tshabong|Kgalagadi||Botswana|Africa/Gaborone
Yirol|Lakes||South Sudan|Africa/Juba
San Sebastián|San Sebastián||Puerto Rico|America/Puerto_Rico
San Pedro de Ycuamandyyú|San Pedro||Paraguay|America/Asuncion
Zakynthos|Ionian Islands||Greece|Europe/Athens||ZTH:Zakynthos "Dionysios Solomos"
Pago Pago|Eastern District||American Samoa|Pacific/Pago_Pago||PPG:Pago Pago
Bartica|Cuyuni-Mazaruni||Guyana|America/Guyana
Basse-Terre|Guadeloupe||Guadeloupe|America/Guadeloupe
Fort Liberté|Nord-Est||Haiti|America/Port-au-Prince
Paro|Paro||Bhutan|Asia/Thimphu||PBH:Paro
Pamandzi|Pamandzi||Mayotte|Indian/Mayotte
Samaná|Samaná||Dominican Republic|America/Santo_Domingo
Ermoúpolis|South Aegean||Greece|Europe/Athens
Corozal|Corozal||Puerto Rico|America/Puerto_Rico
Encamp|Encamp||Andorra|Europe/Andorra
Areguá|Central||Paraguay|America/Asuncion
Kavaratti|Laccadives||India|Asia/Kolkata
Vanimo|Sandaun||Papua New Guinea|Pacific/Port_Moresby
Fuvahmulah|Gnyaviyani Atoll||Maldives|Indian/Maldives
Porto Novo|Porto Novo||Cape Verde|Atlantic/Cape_Verde
Samukh|Samux||Azerbaijan|Asia/Baku
Berane|Berane||Montenegro|Europe/Podgorica
Pedernales|Pedernales||Dominican Republic|America/Santo_Domingo
Ruyigi|Ruyigi||Burundi|Africa/Bujumbura
Al Ghayzah|Al Mahrah||Yemen|Asia/Aden
Sal Rei|Boa Vista||Cape Verde|Atlantic/Cape_Verde||BVC:Aristides Pereira
Cabo Rojo|Cabo Rojo||Puerto Rico|America/Puerto_Rico
Ulcinj|Ulcinj||Montenegro|Europe/Podgorica
Rivière du Rempart|Rivière du Rempart||Mauritius|Indian/Mauritius
Dispur|Assam|AS|India|Asia/Kolkata
Basarabeasca|Basarabeasca||Moldova|Europe/Chisinau
Bolama|Bolama||Guinea-Bissau|Africa/Bissau
Mariehamn|Mariehamns stad||Aland Islands|Europe/Mariehamn
Kralendijk|Bonaire||Caribbean Netherlands|America/Kralendijk||BON:Flamingo
Zardob|Zərdab||Azerbaijan|Asia/Baku
Dashkasan|Daşkǝsǝn||Azerbaijan|Asia/Baku
Al Mahwit|Al Mahwit||Yemen|Asia/Aden
Cacheu|Cacheu||Guinea-Bissau|Africa/Bissau
Queenstown|Otago||New Zealand|Pacific/Auckland||ZQN:Queenstown
Choyr|Govĭ-Sumber||Mongolia|Asia/Ulaanbaatar
Sarpang|Geylegphug||Bhutan|Asia/Thimphu
Wé|Loyalty Islands||New Caledonia|Pacific/Noumea
Sarnen|Obwalden||Switzerland|Europe/Zurich
Shannon|Munster||Ireland|Europe/Dublin||SNN:Shannon
Farim|Oio||Guinea-Bissau|Africa/Bissau
Glodeni|Glodeni||Moldova|Europe/Chisinau
Dembeni|Dembeni||Mayotte|Indian/Mayotte
Weeze|North Rhine-Westphalia||Germany|Europe/Berlin||NRN:Weeze (Niederrhein)
Jõhvi|Ida-Virumaa||Estonia|Europe/Tallinn
Muang Phôn-Hông|Vientiane||Laos|Asia/Vientiane
Gobustan|Qobustan||Azerbaijan|Asia/Baku
São Filipe|São Filipe||Cape Verde|Atlantic/Cape_Verde
Paraguarí|Paraguarí||Paraguay|America/Asuncion
Kwale|Kwale||Kenya|Africa/Nairobi
Pedra Badejo|Santa Cruz||Cape Verde|Atlantic/Cape_Verde
Alotau|Milne Bay||Papua New Guinea|Pacific/Port_Moresby
Tarinkot|Oruzgan||Afghanistan|Asia/Kabul
Princes Town|Princes Town||Trinidad and Tobago|America/Port_of_Spain
Marsa Alam|Red Sea||Egypt|Africa/Cairo||RMF:Marsa Alam
Dangriga|Stann Creek||Belize|America/Belize
Hithadhoo|Seenu||Maldives|Indian/Maldives||GAN:Gan
Briceni|Briceni||Moldova|Europe/Chisinau
Catió|Tombali||Guinea-Bissau|Africa/Bissau
Nenagh|Munster||Ireland|Europe/Dublin
Utuado|Utuado||Puerto Rico|America/Puerto_Rico
Sada|Sada||Mayotte|Indian/Mayotte
Argostólion|Ionian Islands||Greece|Europe/Athens||EFL:Kefalonia "Anna Pollatou"
Corozal|Corozal||Belize|America/Belize
Rezina|Rezina||Moldova|Europe/Chisinau
Bueng Kan|Bueng Kan||Thailand|Asia/Bangkok
Tofol|Kosrae||Micronesia|Pacific/Kosrae||KSA:Kosrae
Pamplemousses|Pamplemousses||Mauritius|Indian/Mauritius
Phang Nga|Phang Nga||Thailand|Asia/Bangkok
Trujillo|Colón||Honduras|America/Tegucigalpa
Masally|Masally||Azerbaijan|Asia/Baku
Jabrayil|Jabrayil||Azerbaijan|Asia/Baku
Haapsalu|Lääne||Estonia|Europe/Tallinn
Mwatate|Taita Taveta||Kenya|Africa/Nairobi
Tambura|Western Equatoria||South Sudan|Africa/Juba
Kulhudhuffushi|Haa Dhaalu Atholhu||Maldives|Indian/Maldives||HAQ:Hanimaadhoo
Unión Chocó|Emberá||Panama|America/Panama
Donduşeni|Donduşeni||Moldova|Europe/Chisinau
Juana Díaz|Juana Díaz||Puerto Rico|America/Puerto_Rico
Greymouth|West Coast||New Zealand|Pacific/Auckland
Altdorf|Uri||Switzerland|Europe/Zurich
Kundiawa|Chimbu||Papua New Guinea|Pacific/Port_Moresby
San Lorenzo|San Lorenzo||Puerto Rico|America/Puerto_Rico
Morant Bay|St. Thomas||Jamaica|America/Jamaica
Ocniţa|Raionul Ocniţa||Moldova|Europe/Chisinau
Samdrup Jongkhar|Samdrup Jongkhar||Bhutan|Asia/Thimphu
Isabel Segunda|Vieques||Puerto Rico|America/Puerto_Rico
Guánica|Guánica||Puerto Rico|America/Puerto_Rico
Eisenstadt|Burgenland||Austria|Europe/Vienna
Goranboy|Goranboy||Azerbaijan|Asia/Baku
Kasane|Chobe||Botswana|Africa/Gaborone||BBK:Kasane
Rožaje|Opština Rožaje||Montenegro|Europe/Podgorica
Mae Hong Son|Mae Hong Son||Thailand|Asia/Bangkok
Rutana|Rutana||Burundi|Africa/Bujumbura
Opuwo|Kunene||Namibia|Africa/Windhoek
Nhlangano|Shiselweni||Eswatini|Africa/Mbabane
Baabda|Mont-Liban||Lebanon|Asia/Beirut
Dhuusamarreeb|Galguduud||Somalia|Africa/Mogadishu
Selfoss|South||Iceland|Atlantic/Reykjavik
Qala i Naw|Badghis||Afghanistan|Asia/Kabul
Ixtapa|Guerrero||Mexico|America/Mexico_City||ZIH:Ixtapa-Zihuatanejo
Gurabo|Gurabo||Puerto Rico|America/Puerto_Rico
Chitré|Herrera||Panama|America/Panama
Saint Sampson|St Sampson||Guernsey|Europe/Guernsey
Sabana Grande|Sabana Grande||Puerto Rico|America/Puerto_Rico
Wangdue Phodrang|Wangdi Phodrang||Bhutan|Asia/Thimphu
Buba|Quinara||Guinea-Bissau|Africa/Bissau
Aibonito|Aibonito||Puerto Rico|America/Puerto_Rico
Las Tablas|Los Santos||Panama|America/Panama
Juncos|Juncos||Puerto Rico|America/Puerto_Rico
Nueva Ocotepeque|Ocotepeque||Honduras|America/Tegucigalpa
Magas|Ingushetiya Republic||Russia|Europe/Moscow
Luba|Bioko Sur||Equatorial Guinea|Africa/Malabo
Naftalan|Naftalan||Azerbaijan|Asia/Baku
Siparia|Siparia||Trinidad and Tobago|America/Port_of_Spain
Cul de Sac|||Sint Maarten|America/Lower_Princes||SXM:Princess Juliana
Evinayong|Centro Sur||Equatorial Guinea|Africa/Malabo
Birao|Vakaga||Central African Rep.|Africa/Bangui
Road Town|||British Virgin Islands|America/Tortola||EIS:Terrance B. Lettsome
Muramvya|Gitega||Burundi|Africa/Bujumbura
Canovanas|Canóvanas||Puerto Rico|America/Puerto_Rico
Kalbajar|Kalbajar||Azerbaijan|Asia/Baku
Stans|Nidwalden||Switzerland|Europe/Zurich
Ash Shihaniyah|Al-Shahaniya||Qatar|Asia/Qatar
Levuka|Eastern||Fiji|Pacific/Fiji
Port Mathurin|Rodrigues||Mauritius|Indian/Mauritius
Luquillo|Luquillo||Puerto Rico|America/Puerto_Rico
Anenii Noi|Anenii Noi||Moldova|Europe/Chisinau
Tari|Hela||Papua New Guinea|Pacific/Port_Moresby
Montpelier|Vermont|VT|US|America/New_York
Sant Julià de Lòria|Sant Julià de Loria||Andorra|Europe/Andorra
Sorø|Zealand||Denmark|Europe/Copenhagen
Sen Monorom|Mondolkiri||Cambodia|Asia/Phnom_Penh
Gracias|Lempira||Honduras|America/Tegucigalpa
Port Maria|St. Mary||Jamaica|America/Jamaica
Monaghan|Ulster||Ireland|Europe/Dublin
Bandraboua|Bandraboua||Mayotte|Indian/Mayotte
Ramsey|Ramsey||Isle of Man|Europe/Isle_of_Man
San Andros|North Andros||Bahamas|America/Nassau
Paide|Järvamaa||Estonia|Europe/Tallinn
Falmouth|Trelawny||Jamaica|America/Jamaica
Mtsamboro|Mtsamboro||Mayotte|Indian/Mayotte
Kodok|Upper Nile||South Sudan|Africa/Juba
Isale|Bujumbura Rural||Burundi|Africa/Bujumbura
Ştefan Vodă|Ştefan-Vodă||Moldova|Europe/Chisinau
Bentiu|Unity||South Sudan|Africa/Juba
Outapi|Omusati||Namibia|Africa/Windhoek
Yardımlı|Yardımlı||Azerbaijan|Asia/Baku
Tsingoni|Tsingoni||Mayotte|Indian/Mayotte
Arroyo|Arroyo||Puerto Rico|America/Puerto_Rico
Coxen Hole|Bay Islands||Honduras|America/Tegucigalpa||RTB:Juan Manuel Gálvez
Saint George's|Saint George||Grenada|America/Grenada||GND:Maurice Bishop
Same|Manufahi||Timor-Leste|Asia/Dili
Zangilan|Zǝngilan||Azerbaijan|Asia/Baku
Iqaluit|Nunavut|NU|Canada|America/Iqaluit
Santa María Huatulco|Oaxaca||Mexico|America/Mexico_City||HUX:Bahías de Huatulco
Sidqabad|Kapisa||Afghanistan|Asia/Kabul
Al 'Alamayn|Matruh||Egypt|Africa/Cairo||DBB:El Alamein
Salto del Guairá|Canindeyú||Paraguay|America/Asuncion
Mtskheta|Mtskheta-Mtianeti||Georgia|Asia/Tbilisi
Lucea|Hanover||Jamaica|America/Jamaica
Colonia|Yap||Micronesia|Pacific/Chuuk||YAP:Yap
Hanga Roa|Valparaíso||Chile|Pacific/Easter||IPC:Mataveri
George Town|Exuma||Bahamas|America/Nassau
Yeghegnadzor|Vayots Dzor||Armenia|Asia/Yerevan
Inírida|Guainía||Colombia|America/Bogota
Diekirch|Diekirch||Luxembourg|Europe/Luxembourg
Puerto Baquerizo Moreno|Galápagos||Ecuador|Pacific/Galapagos
Ouangani|Ouangani||Mayotte|Indian/Mayotte
Cascade|Cascade||Seychelles|Indian/Mahe
Santa Isabel|Santa Isabel||Puerto Rico|America/Puerto_Rico
la Massana|La Massana||Andorra|Europe/Andorra
Chiconi|Chiconi||Mayotte|Indian/Mayotte
Lares|Lares||Puerto Rico|America/Puerto_Rico
Mobaye|Basse-Kotto||Central African Rep.|Africa/Bangui
Gizo|Western Province||Solomon Islands|Pacific/Guadalcanal
Kapoeta|Eastern Equatoria||South Sudan|Africa/Juba
Auki|Malaita||Solomon Islands|Pacific/Guadalcanal
Shibam|Muhafazat Hadramaout||Yemen|Asia/Aden||GXF:Seiyun Hadhramaut
Yabucoa|Yabucoa||Puerto Rico|America/Puerto_Rico
Palikir|Pohnpei||Micronesia|Pacific/Pohnpei
Criuleni|Criuleni||Moldova|Europe/Chisinau
Bururi|Bururi||Burundi|Africa/Bujumbura
Qubadlı|Qubadlı||Azerbaijan|Asia/Baku
Peñuelas|Peñuelas||Puerto Rico|America/Puerto_Rico
Valletta|Valletta||Malta|Europe/Malta||MLA:Malta
Billund|South Denmark||Denmark|Europe/Copenhagen||BLL:Billund
Laborie|Laborie||Saint Lucia|America/St_Lucia
Călăraşi|Călăraşi||Romania|Europe/Bucharest
Kittilä|Lapland||Finland|Europe/Helsinki||KTT:Kittilä
Las Piedras|Las Piedras||Puerto Rico|America/Puerto_Rico
Asau|Vaisigano||Samoa|Pacific/Apia
Teleneşti|Teleneşti||Moldova|Europe/Chisinau
Quinhámel|Biombo||Guinea-Bissau|Africa/Bissau
Oğuz|Oğuz||Azerbaijan|Asia/Baku
Jimaní|Independencia||Dominican Republic|America/Santo_Domingo
Eenhana|Ohangwena||Namibia|Africa/Windhoek
Lihue|Hawaii|HI|US|Pacific/Honolulu||LIH:Lihue
Quartier Militaire|Moka||Mauritius|Indian/Mauritius
Jõgeva|Jõgevamaa||Estonia|Europe/Tallinn
Mongomo|Wele-Nzas||Equatorial Guinea|Africa/Malabo
Thinadhoo|Gaafu Dhaalu Atoll||Maldives|Indian/Maldives
Salinas|Salinas||Puerto Rico|America/Puerto_Rico
Mabaruma|Barima-Waini||Guyana|America/Guyana
Gospić|Ličko-Senjska||Croatia|Europe/Zagreb
Bandrele|Bandrele||Mayotte|Indian/Mayotte
Calheta de São Miguel|São Miguel||Cape Verde|Atlantic/Cape_Verde
Funafuti|Funafuti||Tuvalu|Pacific/Funafuti
Tivat|Tivat||Montenegro|Europe/Podgorica
Ceiba|Ceiba||Puerto Rico|America/Puerto_Rico
Jakar|Bumthang||Bhutan|Asia/Thimphu
Saint-Pierre|Saint-Pierre||St. Pierre and Miquelon|America/Miquelon
Chirongui|Chirongui||Mayotte|Indian/Mayotte
Şoldăneşti|Şoldăneşti||Moldova|Europe/Chisinau
Siteki|Lubombo||Eswatini|Africa/Mbabane
Añasco|Añasco||Puerto Rico|America/Puerto_Rico
Choiseul|Choiseul||Saint Lucia|America/St_Lucia
Viqueque|Viqueque||Timor-Leste|Asia/Dili
Kolonia|Pohnpei||Micronesia|Pacific/Pohnpei
Gustavia|||Saint Barthelemy|America/St_Barthelemy
Khojaly|Xocalı||Azerbaijan|Asia/Baku
Lorengau|Manus||Papua New Guinea|Pacific/Port_Moresby
Piggs Peak|Hhohho||Eswatini|Africa/Mbabane
Marigot|||Saint Martin|America/Marigot
Florida|Florida||Puerto Rico|America/Puerto_Rico
Appenzell|Appenzell Innerrhoden||Switzerland|Europe/Zurich
Kerema|Gulf||Papua New Guinea|Pacific/Port_Moresby
Hatillo|Hatillo||Puerto Rico|America/Puerto_Rico
Quebradillas|Quebradillas||Puerto Rico|America/Puerto_Rico
Cankuzo|Cankuzo||Burundi|Africa/Bujumbura
Salavan|Salavan||Laos|Asia/Vientiane
Kerewan|North Bank||Gambia|Africa/Banjul
Punta Gorda|Toledo||Belize|America/Belize
Samtse|Samchi||Bhutan|Asia/Thimphu
Fish Town|River Gee||Liberia|Africa/Monrovia
Bocas del Toro|Bocas del Toro||Panama|America/Panama
Peel|Peel||Isle of Man|Europe/Isle_of_Man
Kotor|Kotor||Montenegro|Europe/Podgorica
Bouéni|Bouéni||Mayotte|Indian/Mayotte
La Esperanza|Intibucá||Honduras|America/Tegucigalpa
Marsh Harbour|Central Abaco||Bahamas|America/Nassau
Robertsport|Grand Cape Mount||Liberia|Africa/Monrovia
Madinat ash Shamal|Madinat ash Shamal||Qatar|Asia/Qatar
Lajas|Lajas||Puerto Rico|America/Puerto_Rico
Sisimiut|Qeqqata||Greenland|America/Nuuk
Guayanilla|Guayanilla||Puerto Rico|America/Puerto_Rico
Danilovgrad|Danilovgrad||Montenegro|Europe/Podgorica
Vaduz|Vaduz||Liechtenstein|Europe/Vaduz
Couva|Couva-Tabaquite-Talparo||Trinidad and Tobago|America/Port_of_Spain
Rapla|Raplamaa||Estonia|Europe/Tallinn
Põlva|Põlvamaa||Estonia|Europe/Tallinn
Grevenmacher|Grevenmacher||Luxembourg|Europe/Luxembourg
Adjuntas|Adjuntas||Puerto Rico|America/Puerto_Rico
Cidra|Cidra||Puerto Rico|America/Puerto_Rico
Naifaru|Lhaviyani Atholhu||Maldives|Indian/Maldives
M'Tsangamouji|M'Tsangamouji||Mayotte|Indian/Mayotte
Klaksvík|Norðoyar||Faroe Islands|Atlantic/Faroe
Georgetown|Ascension||Saint Helena|Atlantic/St_Helena
Omuthiya|Oshikoto||Namibia|Africa/Windhoek
Puerto Lempira|Gracias a Dios||Honduras|America/Tegucigalpa
Moca|Moca||Puerto Rico|America/Puerto_Rico
Nieuw Amsterdam|Commewijne||Suriname|America/Paramaribo
Kani-Kéli|Kani-Kéli||Mayotte|Indian/Mayotte
Wiltz|Wiltz||Luxembourg|Europe/Luxembourg
Pante Makasar|Oecusse||Timor-Leste|Asia/Dili||OEC:Oecusse Route of the Sandalwood
Idri|Ash Shati||Libya|Africa/Tripoli
Barclayville|Grand Kru||Liberia|Africa/Monrovia
Vadsø|||Norway|Europe/Oslo
Comerío|Comerío||Puerto Rico|America/Puerto_Rico
Naguabo|Naguabo||Puerto Rico|America/Puerto_Rico
Acoua|Acoua||Mayotte|Indian/Mayotte
Massenya|Chari-Baguirmi||Chad|Africa/Ndjamena
Cogo|Litoral||Equatorial Guinea|Africa/Malabo||OCS:Corisco
Aguas Buenas|Aguas Buenas||Puerto Rico|America/Puerto_Rico
Vieux Fort|Vieux-Fort||Saint Lucia|America/St_Lucia||UVF:Hewanorra
Koné|North Province||New Caledonia|Pacific/Noumea
Lobamba|Hhohho||Eswatini|Africa/Mbabane
Villalba|Villalba||Puerto Rico|America/Puerto_Rico
Janjanbureh|Central River||Gambia|Africa/Banjul
Mulifanua|Aiga-i-le-Tai||Samoa|Pacific/Apia
Halba|Aakkar||Lebanon|Asia/Beirut
San Marino|San Marino||San Marino|Europe/San_Marino
Toa Alta|Toa Alta||Puerto Rico|America/Puerto_Rico
Vila do Maio|Maio||Cape Verde|Atlantic/Cape_Verde
Souillac|Savanne||Mauritius|Indian/Mauritius
San Antonio de Palé|Annobon||Equatorial Guinea|Africa/Malabo
Ilulissat|Avannaata||Greenland|America/Nuuk||JAV:Ilulissat
Bopolu|Gbarpolu||Liberia|Africa/Monrovia
Tarrafal de São Nicolau|Tarrafal de São Nicolau||Cape Verde|Atlantic/Cape_Verde
Tamarin|Black River||Mauritius|Indian/Mauritius
Loíza|Loíza||Puerto Rico|America/Puerto_Rico
Attapeu|Attapu||Laos|Asia/Vientiane
Patillas|Patillas||Puerto Rico|America/Puerto_Rico
Camuy|Camuy||Puerto Rico|America/Puerto_Rico
Black River|St. Elizabeth||Jamaica|America/Jamaica
Krapina|Krapinsko-Zagorska||Croatia|Europe/Zagreb
Mahdia|Potaro-Siparuni||Guyana|America/Guyana
Anse Boileau|Anse Boileau||Seychelles|Indian/Mahe
Bel Ombre|Bel Ombre||Seychelles|Indian/Mahe
Cocieri|Dubăsari||Moldova|Europe/Chisinau
Beau Vallon|Beau Vallon||Seychelles|Indian/Mahe
Mojkovac|Mojkovac||Montenegro|Europe/Podgorica
Bardaï|Tibesti||Chad|Africa/Ndjamena
Aguada|Aguada||Puerto Rico|America/Puerto_Rico
Ivalo|Lapland||Finland|Europe/Helsinki||IVL:Ivalo
Albina|Marowijne||Suriname|America/Paramaribo
Pazin|Istria||Croatia|Europe/Zagreb
Bangar|Temburong||Brunei|Asia/Brunei
Wabag|Enga||Papua New Guinea|Pacific/Port_Moresby
Cantemir|Cantemir||Moldova|Europe/Chisinau
Neiafu|Vava‘u||Tonga|Pacific/Tongatapu||VAV:Vava'u
Anse Royale|Anse Royale||Seychelles|Indian/Mahe
Tuzi|Tuzi||Montenegro|Europe/Podgorica
High Rock|East Grand Bahama||Bahamas|America/Nassau
Cockburn Town|||Turks and Caicos|America/Grand_Turk
Mwaro|Gitega||Burundi|Africa/Bujumbura
Emporeío|South Aegean||Greece|Europe/Athens||JTR:Santorini
Raja|Western Bahr al Ghazal||South Sudan|Africa/Juba
Khojavend|Khojavend||Azerbaijan|Asia/Baku
Uturoa|Leeward Islands||French Polynesia|Pacific/Tahiti
Speightstown|Saint Peter||Barbados|America/Barbados
Portsmouth|Saint John||Dominica|America/Dominica
Plav|Opština Plav||Montenegro|Europe/Podgorica
River Cess|River Cess||Liberia|Africa/Monrovia
Jayuya|Jayuya||Puerto Rico|America/Puerto_Rico
Port Erin|Port Erin||Isle of Man|Europe/Isle_of_Man
Mersch|Mersch||Luxembourg|Europe/Luxembourg
Micoud|Micoud||Saint Lucia|America/St_Lucia
Gouyave|Saint John||Grenada|America/Grenada
Cidade Velha|Ribeira Grande de Santiago||Cape Verde|Atlantic/Cape_Verde
Canillo|Canillo||Andorra|Europe/Andorra
Ciales|Ciales||Puerto Rico|America/Puerto_Rico
Port Glaud|Port Glaud||Seychelles|Indian/Mahe
Luang Namtha|Loungnamtha||Laos|Asia/Vientiane
Qaqortoq|Kujalleq||Greenland|America/Nuuk
Groningen|Saramacca||Suriname|America/Paramaribo
Kärdla|Hiiumaa||Estonia|Europe/Tallinn
Sandy Point Town|Saint Anne Sandy Point||St. Kitts and Nevis|America/St_Kitts
Castletown|Castletown||Isle of Man|Europe/Isle_of_Man
Vreed-en-Hoop|Essequibo Islands-West Demerara||Guyana|America/Guyana
Ordino|Ordino||Andorra|Europe/Andorra
Dhihdhoo|Haa Alifu Atholhu||Maldives|Indian/Maldives
Trashi Yangtse|Trashi Yangste||Bhutan|Asia/Thimphu
Barranquitas|Barranquitas||Puerto Rico|America/Puerto_Rico
Taoudenni|Taoudénit||Mali|Africa/Bamako
Aasiaat|Qeqertalik||Greenland|America/Nuuk
Ribeira Grande|Ribeira Grande||Cape Verde|Atlantic/Cape_Verde
Kolašin|Opština Kolašin||Montenegro|Europe/Podgorica
Mongar|Mongar||Bhutan|Asia/Thimphu
São Domingos|São Domingos||Cape Verde|Atlantic/Cape_Verde
La Foa|South Province||New Caledonia|Pacific/Noumea
Viligili|Gaafu Alif Atoll||Maldives|Indian/Maldives
Fig Tree|Saint John Figtree||St. Kitts and Nevis|America/St_Kitts
Soufrière|Soufrière||Saint Lucia|America/St_Lucia
Iron River|Michigan|MI|US|America/Menominee
Funadhoo|Shaviyani Atholhu||Maldives|Indian/Maldives
Edinburgh of the Seven Seas|Tristan da Cunha||Saint Helena|Atlantic/St_Helena
Tsimasham|Chukha||Bhutan|Asia/Thimphu
Ribeira Brava|Ribeira Brava||Cape Verde|Atlantic/Cape_Verde
Eydhafushi|Baa Atholhu||Maldives|Indian/Maldives
Trongsa|Tongsa||Bhutan|Asia/Thimphu
Cruz Bay|Saint John Island||US Virgin Islands|America/St_Thomas
Ísafjörður|Westfjords||Iceland|Atlantic/Reykjavik
Buala|Isabel||Solomon Islands|Pacific/Guadalcanal
Sauðárkrókur|Northwest||Iceland|Atlantic/Reykjavik
Berekua|Saint Patrick||Dominica|America/Dominica
Takamaka|Takamaka||Seychelles|Indian/Mahe
Egilsstaðir|East||Iceland|Atlantic/Reykjavik
Mkokotoni|Zanzibar North||Tanzania|Africa/Dar_es_Salaam
Market Shop|Saint George Gingerland||St. Kitts and Nevis|America/St_Kitts
Grenville|Saint Andrew||Grenada|America/Grenada
Fuerte Olimpo|Alto Paraguay||Paraguay|America/Asuncion
Saint Paul's|Saint Paul Capesterre||St. Kitts and Nevis|America/St_Kitts
Morovis|Morovis||Puerto Rico|America/Puerto_Rico
Yuscarán|El Paraíso||Honduras|America/Tegucigalpa
Longyearbyen|Svalbard||Svalbard and Jan Mayen|Arctic/Longyearbyen
Middle Island|Middle Island||St. Kitts and Nevis|America/St_Kitts
Laçın|Laçın||Azerbaijan|Asia/Baku
Oistins|Christ Church||Barbados|America/Barbados
Victoria|Saint Mark||Grenada|America/Grenada
Daga|Dagana||Bhutan|Asia/Thimphu
Nova Sintra|Brava||Cape Verde|Atlantic/Cape_Verde
Stanley|||Falkland Islands|Atlantic/Stanley
Koani|Zanzibar Central/South||Tanzania|Africa/Dar_es_Salaam
Lupane|Matabeleland North||Zimbabwe|Africa/Harare
Sharan|Paktika||Afghanistan|Asia/Kabul
Saint Joseph|Saint Joseph||Dominica|America/Dominica
Mahibadhoo|Southern Ari Atoll||Maldives|Indian/Maldives
Maunabo|Maunabo||Puerto Rico|America/Puerto_Rico
Totness|Coronie||Suriname|America/Paramaribo
Hermansverk|Vestland||Norway|Europe/Oslo
Kirakira|Makira||Solomon Islands|Pacific/Guadalcanal
Onverwacht|Para||Suriname|America/Paramaribo
Arno|Arno Atoll||Marshall Islands|Pacific/Majuro
Nicola Town|Christ Church Nichola Town||St. Kitts and Nevis|America/St_Kitts
Picos|São Salvador do Mundo||Cape Verde|Atlantic/Cape_Verde
The Valley|The Valley||Anguilla|America/Anguilla
Naranjito|Naranjito||Puerto Rico|America/Puerto_Rico
Mansa Konko|Lower River||Gambia|Africa/Banjul
Žabljak|Opština Žabljak||Montenegro|Europe/Podgorica
Lhuentse|Lhuntse||Bhutan|Asia/Thimphu
Wesley|Saint Andrew||Dominica|America/Dominica
Manatutu|Manatuto||Timor-Leste|Asia/Dili
North Side|North Side||Cayman Islands|America/Cayman
Afega|Tuamasaga||Samoa|Pacific/Apia
Toa Baja|Toa Baja||Puerto Rico|America/Puerto_Rico
Tabwakea|Line Islands||Kiribati|Pacific/Kiritimati||CXI:Cassidy
Piggotts|Saint George||Antigua|America/Antigua
Borgarnes|West||Iceland|Atlantic/Reykjavik
East End|East End||Cayman Islands|America/Cayman
Fonadhoo|Laamu||Maldives|Indian/Maldives
Laxey|Laxey||Isle of Man|Europe/Isle_of_Man
Bathsheba|Saint Joseph||Barbados|America/Barbados
Clarence Town|Long Island||Bahamas|America/Nassau
Tulagi|Central Province||Solomon Islands|Pacific/Guadalcanal
Pangai|Ha‘apai||Tonga|Pacific/Tongatapu
La Palma|Darién||Panama|America/Panama
Trinity|Trinity Palmetto Point||St. Kitts and Nevis|America/St_Kitts
Georgetown|Charlotte||St. Vincent|America/St_Vincent
Gusinje|Gusinje||Montenegro|Europe/Podgorica
Andoung Tuek|Koh Kong||Cambodia|Asia/Phnom_Penh||DSY:Dara Sakor
Bolands|Saint Mary||Antigua|America/Antigua
Maydanshakhr|Vardak||Afghanistan|Asia/Kabul
Khizi|Xızı||Azerbaijan|Asia/Baku
Manadhoo|Noonu Atoll||Maldives|Indian/Maldives
Un'goofaaru|Raa Atoll||Maldives|Indian/Maldives
Kudahuvadhoo|Dhaalu Atholhu||Maldives|Indian/Maldives
Fuglafjørður|Eysturoy||Faroe Islands|Atlantic/Faroe
Charlestown|Saint Paul Charlestown||St. Kitts and Nevis|America/St_Kitts
Spanish Wells|Spanish Wells||Bahamas|America/Nassau
Rincón|Rincón||Puerto Rico|America/Puerto_Rico
Plužine|Opština Plužine||Montenegro|Europe/Podgorica
Culebra|Culebra||Puerto Rico|America/Puerto_Rico
'Ohonua|ʻEua||Tonga|Pacific/Tongatapu
Leulumoega|A'ana||Samoa|Pacific/Apia
Ha|Haa||Bhutan|Asia/Thimphu
Figari|Corsica||France|Europe/Paris||FSC:Figari Sud-Corse
Isangel|Tafea||Vanuatu|Pacific/Efate
Pombas|Paul||Cape Verde|Atlantic/Cape_Verde
Soufrière|Saint Mark||Dominica|America/Dominica
Philipsburg|||Sint Maarten|America/Lower_Princes
Holetown|Saint James||Barbados|America/Barbados
Codrington|Barbuda||Antigua|America/Antigua
Saint David's|Saint David||Grenada|America/Grenada
Sauteurs|Saint Patrick||Grenada|America/Grenada
Hayma'|Al Wusta||Oman|Asia/Muscat
Anse La Raye|Anse-la-Raye||Saint Lucia|America/St_Lucia
Taiohae|Îles Marquises||French Polynesia|Pacific/Marquesas
Safotu|Gagaifomauga||Samoa|Pacific/Apia
Pointe Michel|Saint Luke||Dominica|America/Dominica
Mata-Utu|Uvea||Wallis and Futuna|Pacific/Wallis||WLS:Hihifo
Jabor|Jaluit Atoll||Marshall Islands|Pacific/Majuro
Arthur's Town|Cat Island||Bahamas|America/Nassau
Maricao|Maricao||Puerto Rico|America/Puerto_Rico
Sola|Torba||Vanuatu|Pacific/Efate
Redange-sur-Attert|Redange||Luxembourg|Europe/Luxembourg
Santo António|Príncipe||São Tomé|Africa/Sao_Tome
Madingou|Bouenza||Congo|Africa/Brazzaville
Miquelon|Miquelon-Langlade||St. Pierre and Miquelon|America/Miquelon
Veymandoo|Thaa Atholhu||Maldives|Indian/Maldives
Yaren|Yaren||Nauru|Pacific/Nauru
Oranjestad|Sint Eustatius||Caribbean Netherlands|America/Kralendijk
Lufilufi|Atua||Samoa|Pacific/Apia
Andrijevica|Andrijevica||Montenegro|Europe/Podgorica
Taro|Choiseul||Solomon Islands|Pacific/Guadalcanal
Cova Figueira|Santa Catarina do Fogo||Cape Verde|Atlantic/Cape_Verde
Hagåtña|Hagatna||Guam|Pacific/Guam||GUM:Antonio B. Won Pat
Miðvágur|Vágar||Faroe Islands|Atlantic/Faroe
Las Marías|Las Marías||Puerto Rico|America/Puerto_Rico
Muli|Meemu Atholhu||Maldives|Indian/Maldives
Brades|Saint Peter||Montserrat|America/Montserrat||MNI:John A. Osborne
Hillsborough|Carriacou and Petite Martinique||Grenada|America/Grenada
Barrouallie|Saint Patrick||St. Vincent|America/St_Vincent
Parun|Nuristan||Afghanistan|Asia/Kabul
Parham|Saint Peter||Antigua|America/Antigua
Alice Town|Bimini||Bahamas|America/Nassau
Orocovis|Orocovis||Puerto Rico|America/Puerto_Rico
Blowing Point Village|Blowing Point||Anguilla|America/Anguilla
Crane|Saint Philip||Barbados|America/Barbados
Hamilton|Hamilton city||Bermuda|Atlantic/Bermuda||BDA:L.F. Wade
Colihaut|Saint Peter||Dominica|America/Dominica
Wotje|Wotje Atoll||Marshall Islands|Pacific/Majuro
Kingston|||Norfolk Island|Pacific/Norfolk
Sandy Hill|Sandy Hill||Anguilla|America/Anguilla
Ta'ū|Manu'a||American Samoa|Pacific/Pago_Pago
Trashigang|Tashigang||Bhutan|Asia/Thimphu
Tvøroyri|Suðuroy||Faroe Islands|Atlantic/Faroe
Mili|Mili Atoll||Marshall Islands|Pacific/Majuro
Shemgang|Shemgang||Bhutan|Asia/Thimphu
Port Elizabeth|Grenadines||St. Vincent|America/St_Vincent
Cockburn Town|San Salvador||Bahamas|America/Nassau||ZSA:San Salvador
Vatican City|||Vatican|Europe/Vatican
Namdrik|Namdrik Atoll||Marshall Islands|Pacific/Majuro
Rosalie|Saint David||Dominica|America/Dominica
Cayon|Saint Mary Cayon||St. Kitts and Nevis|America/St_Kitts
Bensonville|Montserrado||Liberia|Africa/Monrovia
Sälen|Dalarna||Sweden|Europe/Stockholm||SCR:Scandinavian Mountains
Vailoa|Palauli||Samoa|Pacific/Apia
Chateaubelair|Saint David||St. Vincent|America/St_Vincent
Nkurenkuru|Kavango West||Namibia|Africa/Windhoek
Lethem|Upper Takutu-Upper Essequibo||Guyana|America/Guyana
Ebon|Ebon Atoll||Marshall Islands|Pacific/Majuro
Lakatoro|Malampa||Vanuatu|Pacific/Efate
Kloulklubed|Peleliu||Palau|Pacific/Palau
Pont Cassé|Saint Paul||Dominica|America/Dominica
East End Village|East End||Anguilla|America/Anguilla
Jamestown|Saint Helena||Saint Helena|Atlantic/St_Helena
Šavnik|Opština Šavnik||Montenegro|Europe/Podgorica
João Teves|São Lourenço dos Órgãos||Cape Verde|Atlantic/Cape_Verde
Alofi|||Niue|Pacific/Niue
Greenland|Saint Andrew||Barbados|America/Barbados
Falmouth|Saint Paul||Antigua|America/Antigua
Sandur|Sandoy||Faroe Islands|Atlantic/Faroe
Kili|Kili Island||Marshall Islands|Pacific/Majuro
Songsong|Rota||Northern Mariana Islands|Pacific/Saipan||ROP:Rota
Dieppe Bay Town|Saint John Capesterre||St. Kitts and Nevis|America/St_Kitts
Monkey Hill|Saint Peter Basseterre||St. Kitts and Nevis|America/St_Kitts
Savave Village|Nukufetau||Tuvalu|Pacific/Funafuti
Ulimang|Ngaraard||Palau|Pacific/Palau
Lata|Temotu||Solomon Islands|Pacific/Guadalcanal
Gasa|Gasa||Bhutan|Asia/Thimphu
Felidhoo|Vaavu Atholhu||Maldives|Indian/Maldives
Nukunonu|Nukunonu||Tokelau|Pacific/Fakaofo
Atafu|Atafu||Tokelau|Pacific/Fakaofo
Flying Fish Cove|||Christmas Island|Indian/Christmas
Newcastle|Saint James Windwa||St. Kitts and Nevis|America/St_Kitts
Mengellang|Ngarchelong||Palau|Pacific/Palau
The Bottom|Saba||Caribbean Netherlands|America/Kralendijk
Likiep|Likiep Atoll||Marshall Islands|Pacific/Majuro
Leava|Sigave||Wallis and Futuna|Pacific/Wallis
Matthew Town|Inagua||Bahamas|America/Nassau
Ailuk|Ailuk Atoll||Marshall Islands|Pacific/Majuro
Ujae|Ujae Atoll||Marshall Islands|Pacific/Majuro
Aur|Aur Atoll||Marshall Islands|Pacific/Majuro
Utrik|Utrik Atoll||Marshall Islands|Pacific/Majuro
Tanrake Village|Nui||Tuvalu|Pacific/Funafuti
Cotton Ground|Saint Thomas Lowland||St. Kitts and Nevis|America/St_Kitts
West Ilsley|England||UK|Europe/London
Lae|Lae Atoll||Marshall Islands|Pacific/Majuro
Hihifo|Niuas||Tonga|Pacific/Tongatapu
Ngchesar Hamlet|Ngchesar||Palau|Pacific/Palau
Mejit|Mejit Island||Marshall Islands|Pacific/Majuro
Sandy Ground Village|Sandy Ground||Anguilla|America/Anguilla
Melekeok Village|Melekeok||Palau|Pacific/Palau
Ngchemiangel|Aimeliik||Palau|Pacific/Palau
Toga Village|Nanumanga||Tuvalu|Pacific/Funafuti
Vingt Cinq|Agalega Islands||Mauritius|Indian/Mauritius
Asau Village|Vaitupu||Tuvalu|Pacific/Funafuti
Colonel Hill|Crooked Island and Long Cay||Bahamas|America/Nassau
Alo|Alo||Wallis and Futuna|Pacific/Wallis
Karyes|Mount Athos||Greece|Europe/Athens
Abraham's Bay|Mayaguana||Bahamas|America/Nassau
Kulia Village|Niutao||Tuvalu|Pacific/Funafuti
Ngerkeai|Ngiwal||Palau|Pacific/Palau
Ngardmau|Ngardmau||Palau|Pacific/Palau
Angaur State|Angaur||Palau|Pacific/Palau
Kayangel|Kayangel||Palau|Pacific/Palau
Wotho|Wotho Atoll||Marshall Islands|Pacific/Majuro
Layou|Saint Andrew||St. Vincent|America/St_Vincent
Waitangi|Chatham Islands||New Zealand|Pacific/Chatham
Imeong Hamlet|Ngaremlengui||Palau|Pacific/Palau
Fale|Fakaofo||Tokelau|Pacific/Fakaofo
West Island|||Cocos Islands|Indian/Cocos||CCK:Cocos (Keeling) Islands
Fort Wellington|Mahaica-Berbice||Guyana|America/Guyana
Lib|Lib Island||Marshall Islands|Pacific/Majuro
Jabat|Jabat Island||Marshall Islands|Pacific/Kwajalein
Port Nelson|Rum Cay||Bahamas|America/Nassau
Samamea|Va‘a-o-Fonoti||Samoa|Pacific/Apia
Duncan Town|Ragged Island||Bahamas|America/Nassau
Cargados Carajos|Cargados Carajos||Mauritius|Indian/Mauritius
Ngetkib|Airai||Palau|Pacific/Palau
Adamstown|||Pitcairn|Pacific/Pitcairn
Port-aux-Français|Kerguelen||French Southern Lands|Indian/Kerguelen
Tobi Village|Hatohobei||Palau|Pacific/Palau
Taulaga|Swains Island||American Samoa|Pacific/Pago_Pago
Sonsorol Village|Sonsorol||Palau|Pacific/Palau
Rongelap|Rongelap Atoll||Marshall Islands|Pacific/Majuro
Olonkinbyen|Jan Mayen||Svalbard and Jan Mayen|Arctic/Longyearbyen
El Porvenir|Guna Yala||Panama|America/Panama
Grytviken|||South Georgia|Atlantic/South_Georgia
Arafat|Nouakchott Sud||Mauritania|Africa/Nouakchott
West End Village|West End||Anguilla|America/Anguilla
Crosby|Marown||Isle of Man|Europe/Isle_of_Man
Llano Tugrí|Ngöbe-Buglé||Panama|America/Panama
Djanet|||Algeria|Africa/Algiers||DJG:Tiska Djanet
Santon|Santon||Isle of Man|Europe/Isle_of_Man
Bride|Bride||Isle of Man|Europe/Isle_of_Man
Onchan|Onchan||Isle of Man|Europe/Isle_of_Man
Ballasalla|Malew||Isle of Man|Europe/Isle_of_Man
Haselbachtal|Saxony||Germany|Europe/Berlin
South Hill Village|South Hill||Anguilla|America/Anguilla
La Passe|La Digue||Seychelles|Indian/Mahe
Governor's Harbour|Central Eleuthera||Bahamas|America/Nassau
Taroa|Maloelap Atoll||Marshall Islands|Pacific/Majuro
Patrick|Patrick||Isle of Man|Europe/Isle_of_Man
Andreas|Andreas||Isle of Man|Europe/Isle_of_Man
Hard Bargain|Moore's Island||Bahamas|America/Nassau
Saint Peters|Saint Peter||Montserrat|America/Montserrat
North Side|North Side||Anguilla|America/Anguilla
Masons Bay|Acklins||Bahamas|America/Nassau
Maughold|Maughold||Isle of Man|Europe/Isle_of_Man
Kirk Braddan|Braddan||Isle of Man|Europe/Isle_of_Man
Kirkmichael|Michael||Isle of Man|Europe/Isle_of_Man
Umm Salal 'Ali|Baladiyat Umm Salal||Qatar|Asia/Qatar
St Anne|Alderney||Guernsey|Europe/Guernsey
Black Point|Black Point||Bahamas|America/Nassau
Castel|Castel||Guernsey|Europe/Guernsey
Airuk|Ailinglaplap Atoll||Marshall Islands|Pacific/Majuro
Ballaugh|Ballaugh||Isle of Man|Europe/Isle_of_Man
Buka|Bougainville||Papua New Guinea|Pacific/Bougainville
Lungtenzampa|Thimphu||Bhutan|Asia/Thimphu
Satupa'itea|Satupa‘itea||Samoa|Pacific/Apia
Ballabeg|Arbory||Isle of Man|Europe/Isle_of_Man
Stoney Ground|Stoney Ground||Anguilla|America/Anguilla
Four Cross Roads|Saint John||Barbados|America/Barbados
Al-Fulah|West Kordofan State||Sudan|Africa/Khartoum
Saint Saviour|Saint Saviour||Guernsey|Europe/Guernsey
Lezayre|Lezayre||Isle of Man|Europe/Isle_of_Man
Al Jabin|Raymah||Yemen|Asia/Aden
Island Harbour|Island Harbour||Anguilla|America/Anguilla
Mubarak al Kabir|Mubarak al Kabir||Kuwait|Asia/Kuwait
Enewetak|Enewetak Atoll||Marshall Islands|Pacific/Majuro
North Hill Village|North Hill||Anguilla|America/Anguilla
Saratamata|Penama||Vanuatu|Pacific/Efate
Ahau|Rotuma||Fiji|Pacific/Fiji
Ngerulmud|Melekeok||Palau|Pacific/Palau
Port Saint Mary|Port St Mary||Isle of Man|Europe/Isle_of_Man
St Martin|St Martin||Guernsey|Europe/Guernsey
Safotulafai|Fa‘asaleleaga||Samoa|Pacific/Apia
Kurumul|Jiwaka||Papua New Guinea|Pacific/Port_Moresby
Little Cayman|Sister Island||Cayman Islands|America/Cayman
Kathwana|Tharaka - Nithi||Kenya|Africa/Nairobi
Farrington|The Farrington||Anguilla|America/Anguilla
Ngereklmadel|Ngatpang||Palau|Pacific/Palau
Torteval|Torteval||Guernsey|Europe/Guernsey
Welchman Hall|Saint Thomas||Barbados|America/Barbados
Amir Timur|Toshkent||Uzbekistan|Asia/Tashkent
The Quarter|The Quarter||Anguilla|America/Anguilla
Loen|Namu Atoll||Marshall Islands|Pacific/Majuro
Jurby|Jurby||Isle of Man|Europe/Isle_of_Man
George Hill|George Hill||Anguilla|America/Anguilla
Petnjica|Petnjica||Montenegro|Europe/Podgorica
Checker Hall|Saint Lucy||Barbados|America/Barbados
Sefwi Wiawso|Western North||Ghana|Africa/Accra
Le Hocq|St Clement||Jersey|Europe/Jersey
Saint Andrew|Saint Andrew||Guernsey|Europe/Guernsey
Loango|Kouilou||Congo|Africa/Brazzaville
Plymouth|Saint Anthony||Montserrat|America/Montserrat
`.trim().split('\n').map((line) => {
  const [city, region, code, country, iana, aliases, airports] = line.split('|');
  return {
    city, region, code, country, iana,
    aliases: aliases ? aliases.split(',') : [],
    airports: airports ? airports.split(',').map((a) => ({ code: a.slice(0, 3), name: a.slice(4) })) : []
  };
});

if (typeof module !== 'undefined') module.exports = { PLACES };
