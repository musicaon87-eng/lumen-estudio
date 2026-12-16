/**
 * Diccionario inglés ↔ español para estudiantes de ingeniería.
 * Cada fila: palabra | categoría gramatical | pronunciación (IPA, inglés de EE. UU.) | traducción | ejemplo | tema
 * Temas: g = general, e = estudio y universidad, i = ingeniería y ciencia, t = tecnología.
 */
export type PartOfSpeech = "n." | "v." | "adj." | "adv." | "prep." | "conj." | "pron." | "phr.";
export type DictTopic = "g" | "e" | "i" | "t";

export interface DictEntry {
  id: string;
  en: string;
  pos: PartOfSpeech;
  ipa: string;
  es: string;
  ex: string;
  topic: DictTopic;
}

export const DICT_TOPICS: { id: DictTopic; label: string }[] = [
  { id: "g", label: "General" },
  { id: "e", label: "Estudio" },
  { id: "i", label: "Ingeniería y ciencia" },
  { id: "t", label: "Tecnología" },
];

export const POS_LABEL: Record<PartOfSpeech, string> = {
  "n.": "sustantivo",
  "v.": "verbo",
  "adj.": "adjetivo",
  "adv.": "adverbio",
  "prep.": "preposición",
  "conj.": "conjunción",
  "pron.": "pronombre",
  "phr.": "expresión",
};

const RAW = `
able|adj.|ˈeɪbəl|capaz|She is able to solve the equation.|g
about|prep.|əˈbaʊt|acerca de, sobre|This book is about bridges.|g
accurate|adj.|ˈækjərət|preciso, exacto|The scale gives accurate readings.|i
achieve|v.|əˈtʃiv|lograr, alcanzar|We achieved our goal this semester.|g
acid|n.|ˈæsɪd|ácido|Lemon juice is a weak acid.|i
actually|adv.|ˈæktʃuəli|en realidad|It actually works better at night.|g
add|v.|æd|sumar, agregar|Add the two values together.|i
adjust|v.|əˈdʒʌst|ajustar|Adjust the screw until it is tight.|i
advice|n.|ədˈvaɪs|consejo|My tutor gave me good advice.|g
afford|v.|əˈfɔrd|permitirse (pagar)|I can't afford a new laptop.|g
again|adv.|əˈɡɛn|otra vez|Please say it again.|g
agree|v.|əˈɡri|estar de acuerdo|I agree with your answer.|g
air|n.|ɛr|aire|Air expands when it is heated.|i
alloy|n.|ˈælɔɪ|aleación|Steel is an alloy of iron and carbon.|i
already|adv.|ɔlˈrɛdi|ya|I have already finished the lab.|g
also|adv.|ˈɔlsoʊ|también|She also studies physics.|g
amount|n.|əˈmaʊnt|cantidad|Measure the amount of water.|i
analyze|v.|ˈænəˌlaɪz|analizar|Analyze the data before you write.|e
angle|n.|ˈæŋɡəl|ángulo|A right angle measures 90 degrees.|i
answer|n.|ˈænsər|respuesta|Write the answer in the box.|e
apply|v.|əˈplaɪ|aplicar; postularse|Apply the formula to each case.|e
approach|n.|əˈproʊtʃ|enfoque, método|This approach is faster.|g
area|n.|ˈɛriə|área|Find the area of the circle.|i
argue|v.|ˈɑrɡju|discutir, argumentar|They argue about the design.|g
arrive|v.|əˈraɪv|llegar|The bus arrives at eight.|g
assignment|n.|əˈsaɪnmənt|tarea, trabajo asignado|The assignment is due on Friday.|e
assume|v.|əˈsum|suponer|Assume that friction is zero.|i
attend|v.|əˈtɛnd|asistir|I attend class every morning.|e
available|adj.|əˈveɪləbəl|disponible|The lab is available after lunch.|g
average|n.|ˈævərɪdʒ|promedio|My average is 4.2.|e
avoid|v.|əˈvɔɪd|evitar|Avoid touching the hot plate.|g
axis|n.|ˈæksɪs|eje|Label the x-axis in seconds.|i
background|n.|ˈbækˌɡraʊnd|fondo; formación|She has a background in chemistry.|g
battery|n.|ˈbætəri|batería, pila|The battery supplies 9 volts.|t
beam|n.|bim|viga; haz|The steel beam supports the roof.|i
become|v.|bɪˈkʌm|llegar a ser, volverse|I want to become an engineer.|g
before|prep.|bɪˈfɔr|antes de|Read the guide before the lesson.|g
behavior|n.|bɪˈheɪvjər|comportamiento|Study the behavior of the gas.|i
believe|v.|bɪˈliv|creer|I believe the result is correct.|g
bend|v.|bɛnd|doblar|Bend the wire into a loop.|i
between|prep.|bɪˈtwin|entre|Choose a number between 1 and 10.|g
blueprint|n.|ˈbluˌprɪnt|plano|The blueprint shows every room.|i
boil|v.|bɔɪl|hervir|Water boils at 100 °C at sea level.|i
bolt|n.|boʊlt|perno, tornillo con tuerca|Tighten the bolt with a wrench.|i
borrow|v.|ˈbɑroʊ|pedir prestado|Can I borrow your calculator?|g
both|pron.|boʊθ|ambos|Both answers are correct.|g
bridge|n.|brɪdʒ|puente|The bridge crosses the river.|i
bring|v.|brɪŋ|traer|Bring your ruler tomorrow.|g
budget|n.|ˈbʌdʒɪt|presupuesto|The project is over budget.|g
bug|n.|bʌɡ|error (de programa); insecto|There is a bug in line 12.|t
build|v.|bɪld|construir|They build houses with wood.|i
busy|adj.|ˈbɪzi|ocupado|I'm busy this afternoon.|g
calculate|v.|ˈkælkjəˌleɪt|calcular|Calculate the total resistance.|i
capacitor|n.|kəˈpæsɪtər|condensador, capacitor|The capacitor stores charge.|t
careful|adj.|ˈkɛrfəl|cuidadoso|Be careful with the soldering iron.|g
carry|v.|ˈkæri|llevar, cargar|The cable carries the current.|g
cause|n.|kɔz|causa|What is the cause of the failure?|g
ceiling|n.|ˈsilɪŋ|techo (interior)|The lamp hangs from the ceiling.|g
challenge|n.|ˈtʃælɪndʒ|reto, desafío|Calculus is a challenge for me.|g
change|v.|tʃeɪndʒ|cambiar|Change the value of x.|g
charge|n.|tʃɑrdʒ|carga|An electron has a negative charge.|i
chart|n.|tʃɑrt|gráfico, tabla|The chart shows the results.|e
check|v.|tʃɛk|revisar, comprobar|Check your answer twice.|e
choose|v.|tʃuz|elegir|Choose the correct option.|g
circuit|n.|ˈsɝkɪt|circuito|Close the circuit to turn on the LED.|t
classmate|n.|ˈklæsˌmeɪt|compañero de clase|My classmate helped me study.|e
clear|adj.|klɪr|claro|The instructions are clear.|g
close|v.|kloʊz|cerrar|Close the door, please.|g
code|n.|koʊd|código|Write clean code.|t
cold|adj.|koʊld|frío|The metal feels cold.|g
collect|v.|kəˈlɛkt|recolectar, reunir|Collect the data every hour.|e
compare|v.|kəmˈpɛr|comparar|Compare the two graphs.|e
complete|v.|kəmˈplit|completar|Complete the table.|e
compound|n.|ˈkɑmpaʊnd|compuesto|Water is a compound.|i
compute|v.|kəmˈpjut|calcular (con computadora)|The program computes the average.|t
concrete|n.|ˈkɑnkrit|concreto, hormigón|The wall is made of concrete.|i
condition|n.|kənˈdɪʃən|condición|Check the initial conditions.|i
connect|v.|kəˈnɛkt|conectar|Connect the red wire to the positive terminal.|t
consider|v.|kənˈsɪdər|considerar|Consider a ball falling freely.|g
constant|adj.|ˈkɑnstənt|constante|The speed is constant.|i
contain|v.|kənˈteɪn|contener|The box contains ten resistors.|g
control|v.|kənˈtroʊl|controlar|The switch controls the motor.|t
cool|v.|kul|enfriar|Let the circuit cool down.|i
copper|n.|ˈkɑpər|cobre|Copper is a good conductor.|i
correct|adj.|kəˈrɛkt|correcto|Your answer is correct.|e
cost|n.|kɔst|costo|The cost of the parts is low.|g
could|v.|kʊd|podría, podía|Could you explain it again?|g
count|v.|kaʊnt|contar|Count the number of loops.|g
course|n.|kɔrs|curso, asignatura|This course lasts four months.|e
cross|v.|krɔs|cruzar|Cross the street carefully.|g
current|n.|ˈkɝənt|corriente|The current is 2 amperes.|i
curve|n.|kɝv|curva|The curve goes up quickly.|i
cut|v.|kʌt|cortar|Cut the board in half.|g
data|n.|ˈdeɪtə|datos|We need more data.|e
deadline|n.|ˈdɛdˌlaɪn|fecha límite|The deadline is tomorrow.|e
decrease|v.|dɪˈkris|disminuir|The temperature decreases at night.|i
define|v.|dɪˈfaɪn|definir|Define the variables first.|e
degree|n.|dɪˈɡri|grado; título universitario|She has a degree in civil engineering.|e
density|n.|ˈdɛnsɪti|densidad|Water has a density of 1 g/cm³.|i
depend|v.|dɪˈpɛnd|depender|It depends on the temperature.|g
derivative|n.|dɪˈrɪvətɪv|derivada|The derivative of x² is 2x.|i
describe|v.|dɪˈskraɪb|describir|Describe what you see.|g
design|n.|dɪˈzaɪn|diseño|I like the design of this chair.|i
develop|v.|dɪˈvɛləp|desarrollar|They develop new software.|t
device|n.|dɪˈvaɪs|dispositivo|This device measures voltage.|t
diagram|n.|ˈdaɪəˌɡræm|diagrama|Draw a diagram of the circuit.|i
difference|n.|ˈdɪfərəns|diferencia|What is the difference between them?|g
difficult|adj.|ˈdɪfɪˌkʌlt|difícil|The exam was difficult.|e
dimension|n.|dɪˈmɛnʃən|dimensión, medida|Write the dimensions in millimeters.|i
discover|v.|dɪˈskʌvər|descubrir|Marie Curie discovered radium.|i
discuss|v.|dɪˈskʌs|discutir, conversar sobre|Let's discuss the results.|e
distance|n.|ˈdɪstəns|distancia|The distance is 5 kilometers.|i
divide|v.|dɪˈvaɪd|dividir|Divide 10 by 2.|i
download|v.|ˈdaʊnˌloʊd|descargar|Download the file from the website.|t
draft|n.|dræft|borrador|This is only a first draft.|e
draw|v.|drɔ|dibujar|Draw a line 5 cm long.|i
drill|n.|drɪl|taladro|Use the drill to make a hole.|i
during|prep.|ˈdʊrɪŋ|durante|Don't talk during the exam.|g
early|adv.|ˈɝli|temprano|I wake up early.|g
easy|adj.|ˈizi|fácil|The first exercise is easy.|g
efficiency|n.|ɪˈfɪʃənsi|eficiencia|The motor has high efficiency.|i
effort|n.|ˈɛfərt|esfuerzo|Learning takes effort.|g
either|conj.|ˈiðər|o (uno u otro)|You can use either a pen or a pencil.|g
electricity|n.|ɪˌlɛkˈtrɪsɪti|electricidad|Electricity powers the city.|i
element|n.|ˈɛləmənt|elemento|Oxygen is a chemical element.|i
email|n.|ˈiˌmeɪl|correo electrónico|Send me an email.|t
energy|n.|ˈɛnərdʒi|energía|Energy cannot be created or destroyed.|i
engine|n.|ˈɛndʒɪn|motor|The car engine is very loud.|i
engineer|n.|ˌɛndʒɪˈnɪr|ingeniero, ingeniera|My sister is an electrical engineer.|i
enough|adj.|ɪˈnʌf|suficiente|We have enough time.|g
equation|n.|ɪˈkweɪʒən|ecuación|Solve the equation for x.|i
error|n.|ˈɛrər|error|There is an error in the calculation.|e
estimate|v.|ˈɛstɪˌmeɪt|estimar|Estimate the height of the building.|i
evaluate|v.|ɪˈvæljuˌeɪt|evaluar|Evaluate the function at x = 2.|i
even|adv.|ˈivən|incluso, aun|It works even in the rain.|g
exam|n.|ɪɡˈzæm|examen|The exam starts at nine.|e
example|n.|ɪɡˈzæmpəl|ejemplo|Give me an example.|e
expand|v.|ɪkˈspænd|expandir, dilatar|Metals expand when heated.|i
experiment|n.|ɪkˈspɛrəmənt|experimento|The experiment took two hours.|i
explain|v.|ɪkˈspleɪn|explicar|Can you explain this step?|e
failure|n.|ˈfeɪljər|falla, fracaso|The failure was caused by heat.|i
fast|adj.|fæst|rápido|This computer is fast.|g
feature|n.|ˈfitʃər|característica, función|The app has a new feature.|t
field|n.|fild|campo|A magnet creates a magnetic field.|i
figure|n.|ˈfɪɡjər|figura; cifra|See figure 3 on page 10.|e
file|n.|faɪl|archivo|Save the file before closing.|t
find|v.|faɪnd|encontrar|Find the value of y.|g
finish|v.|ˈfɪnɪʃ|terminar|I finish class at four.|g
flow|n.|floʊ|flujo, caudal|Measure the flow of water.|i
fluid|n.|ˈfluɪd|fluido|Air and water are fluids.|i
follow|v.|ˈfɑloʊ|seguir|Follow the instructions.|g
force|n.|fɔrs|fuerza|Force equals mass times acceleration.|i
forget|v.|fərˈɡɛt|olvidar|Don't forget your ID card.|g
formula|n.|ˈfɔrmjələ|fórmula|Use the formula for area.|i
fraction|n.|ˈfrækʃən|fracción|Simplify the fraction.|i
frequency|n.|ˈfrikwənsi|frecuencia|The frequency is 60 hertz.|i
friction|n.|ˈfrɪkʃən|fricción, rozamiento|Friction slows the box down.|i
fuel|n.|ˈfjuəl|combustible|The truck runs on diesel fuel.|i
function|n.|ˈfʌŋkʃən|función|Graph the function f(x).|i
gear|n.|ɡɪr|engranaje|The gear turns the wheel.|i
get|v.|ɡɛt|obtener, conseguir|I get good grades.|g
give|v.|ɡɪv|dar|Give me the pencil.|g
goal|n.|ɡoʊl|meta, objetivo|My goal is to pass physics.|g
grade|n.|ɡreɪd|nota, calificación; grado|I got a good grade.|e
graph|n.|ɡræf|gráfica|The graph is a straight line.|i
gravity|n.|ˈɡrævɪti|gravedad|Gravity pulls the apple down.|i
ground|n.|ɡraʊnd|suelo; tierra (eléctrica)|Connect the wire to ground.|i
group|n.|ɡrup|grupo|We work in groups of three.|e
grow|v.|ɡroʊ|crecer|The population grows every year.|g
guess|v.|ɡɛs|adivinar|Don't guess; calculate it.|g
hammer|n.|ˈhæmər|martillo|Use the hammer to hit the nail.|i
handle|v.|ˈhændəl|manejar|Handle the glass with care.|g
happen|v.|ˈhæpən|pasar, ocurrir|What happens if we double the voltage?|g
hardware|n.|ˈhɑrdˌwɛr|hardware, componentes físicos|The hardware needs an update.|t
heat|n.|hit|calor|Heat flows from hot to cold.|i
height|n.|haɪt|altura|Measure the height of the tower.|i
help|v.|hɛlp|ayudar|Can you help me?|g
however|adv.|haʊˈɛvər|sin embargo|It is cheap; however, it is slow.|g
hypothesis|n.|haɪˈpɑθəsɪs|hipótesis|Test your hypothesis.|i
improve|v.|ɪmˈpruv|mejorar|Practice improves your English.|g
include|v.|ɪnˈklud|incluir|Include units in your answer.|e
increase|v.|ɪnˈkris|aumentar|The pressure increases with depth.|i
input|n.|ˈɪnˌpʊt|entrada|The input is a number.|t
install|v.|ɪnˈstɔl|instalar|Install the program first.|t
instead|adv.|ɪnˈstɛd|en lugar de eso|Use a pencil instead.|g
integral|n.|ˈɪntəɡrəl|integral|The integral gives the area.|i
issue|n.|ˈɪʃu|problema, asunto|We have an issue with the server.|g
join|v.|dʒɔɪn|unir; unirse|Join the two pieces.|g
keep|v.|kip|mantener, guardar|Keep the lab clean.|g
key|n.|ki|llave; tecla; clave|Press the Enter key.|t
knowledge|n.|ˈnɑlɪdʒ|conocimiento|Knowledge is power.|g
laboratory|n.|ˈlæbrəˌtɔri|laboratorio|We meet in the laboratory.|e
late|adj.|leɪt|tarde, atrasado|Don't be late for class.|g
law|n.|lɔ|ley|Newton's second law|i
layer|n.|ˈleɪər|capa|Apply a thin layer of paint.|i
learn|v.|lɝn|aprender|I learn something new every day.|e
leave|v.|liv|salir; dejar|Leave your bag here.|g
lecture|n.|ˈlɛktʃər|clase magistral, conferencia|The lecture was about energy.|e
length|n.|lɛŋkθ|longitud|The length is 3 meters.|i
level|n.|ˈlɛvəl|nivel|Check the water level.|g
lever|n.|ˈlivər|palanca|A lever makes lifting easier.|i
library|n.|ˈlaɪˌbrɛri|biblioteca|I study in the library.|e
lift|v.|lɪft|levantar|Lift the box carefully.|g
light|n.|laɪt|luz|Light travels very fast.|i
limit|n.|ˈlɪmɪt|límite|Find the limit as x approaches 0.|i
line|n.|laɪn|línea|Draw a straight line.|i
liquid|n.|ˈlɪkwɪd|líquido|Pour the liquid slowly.|i
load|n.|loʊd|carga|The beam carries a heavy load.|i
look for|phr.|ˈlʊk fɔr|buscar|I'm looking for my keys.|g
loop|n.|lup|bucle, lazo|The loop runs ten times.|t
loose|adj.|lus|suelto, flojo|The screw is loose.|i
machine|n.|məˈʃin|máquina|The machine cuts metal.|i
magnet|n.|ˈmæɡnɪt|imán|The magnet attracts iron.|i
maintain|v.|meɪnˈteɪn|mantener (en buen estado)|We maintain the equipment.|i
major|n.|ˈmeɪdʒər|carrera, especialidad|My major is mechanical engineering.|e
make sure|phr.|ˈmeɪk ˈʃʊr|asegurarse|Make sure the power is off.|g
mass|n.|mæs|masa|The mass is 2 kilograms.|i
material|n.|məˈtɪriəl|material|Wood is a natural material.|i
matrix|n.|ˈmeɪtrɪks|matriz|Multiply the matrix by the vector.|i
measure|v.|ˈmɛʒər|medir|Measure the voltage across the resistor.|i
melt|v.|mɛlt|derretir, fundir|Ice melts at 0 °C.|i
memory|n.|ˈmɛməri|memoria|The phone has 128 GB of memory.|t
method|n.|ˈmɛθəd|método|Use the substitution method.|e
mistake|n.|mɪˈsteɪk|error, equivocación|Everyone makes mistakes.|g
mix|v.|mɪks|mezclar|Mix the two solutions.|i
model|n.|ˈmɑdəl|modelo|We built a model of the bridge.|i
motion|n.|ˈmoʊʃən|movimiento|Describe the motion of the car.|i
motor|n.|ˈmoʊtər|motor (eléctrico)|The motor spins the fan.|i
move|v.|muv|mover, moverse|Move the slider to the right.|g
multiply|v.|ˈmʌltəˌplaɪ|multiplicar|Multiply both sides by 2.|i
nail|n.|neɪl|clavo; uña|Hit the nail with the hammer.|i
need|v.|nid|necesitar|I need more time.|g
network|n.|ˈnɛtˌwɝk|red|The network is down.|t
noise|n.|nɔɪz|ruido|The signal has a lot of noise.|i
note|n.|noʊt|nota, apunte|Take notes during class.|e
nut|n.|nʌt|tuerca; nuez|Put the nut on the bolt.|i
observe|v.|əbˈzɝv|observar|Observe the color change.|i
obtain|v.|əbˈteɪn|obtener|We obtained good results.|i
often|adv.|ˈɔfən|a menudo|I often study at night.|g
open|v.|ˈoʊpən|abrir|Open your books to page 20.|g
operate|v.|ˈɑpəˌreɪt|operar, funcionar|The machine operates 24 hours a day.|i
order|n.|ˈɔrdər|orden; pedido|Put the steps in order.|g
output|n.|ˈaʊtˌpʊt|salida|The output is shown on the screen.|t
oven|n.|ˈʌvən|horno|Heat the sample in the oven.|g
pass|v.|pæs|aprobar; pasar|I passed the exam!|e
password|n.|ˈpæsˌwɝd|contraseña|Never share your password.|t
pay attention|phr.|ˈpeɪ əˈtɛnʃən|prestar atención|Pay attention to the units.|e
percentage|n.|pərˈsɛntɪdʒ|porcentaje|What percentage passed?|i
perform|v.|pərˈfɔrm|realizar; rendir|Perform the test three times.|i
pipe|n.|paɪp|tubo, tubería|Water flows through the pipe.|i
plan|n.|plæn|plan|Make a study plan.|e
plate|n.|pleɪt|placa; plato|The metal plate is 2 mm thick.|i
pliers|n.|ˈplaɪərz|alicates, pinzas|Cut the wire with pliers.|i
point|n.|pɔɪnt|punto|Plot the point (2, 3).|i
power|n.|ˈpaʊər|potencia; energía|Power is measured in watts.|i
practice|v.|ˈpræktɪs|practicar|Practice every day.|e
pressure|n.|ˈprɛʃər|presión|The pressure is 1 atmosphere.|i
previous|adj.|ˈpriviəs|anterior|See the previous page.|g
probably|adv.|ˈprɑbəbli|probablemente|It will probably rain.|g
problem|n.|ˈprɑbləm|problema|Solve problem 5.|e
process|n.|ˈprɑsɛs|proceso|Describe the process step by step.|i
program|n.|ˈproʊɡræm|programa|Run the program.|t
project|n.|ˈprɑdʒɛkt|proyecto|Our project is a solar car.|e
proof|n.|pruf|demostración, prueba|Write the proof of the theorem.|i
property|n.|ˈprɑpərti|propiedad|Hardness is a property of materials.|i
prove|v.|pruv|demostrar|Prove that the angles are equal.|i
pull|v.|pʊl|jalar, halar|Pull the lever down.|g
pump|n.|pʌmp|bomba (de fluido)|The pump moves water uphill.|i
push|v.|pʊʃ|empujar|Push the button to start.|g
quantity|n.|ˈkwɑntɪti|cantidad, magnitud|Velocity is a vector quantity.|i
question|n.|ˈkwɛstʃən|pregunta|Can I ask a question?|e
quickly|adv.|ˈkwɪkli|rápidamente|Answer quickly.|g
quite|adv.|kwaɪt|bastante|It's quite easy.|g
range|n.|reɪndʒ|rango, alcance|The range of the sensor is 10 m.|i
rate|n.|reɪt|tasa, ritmo|The rate of change is constant.|i
ratio|n.|ˈreɪʃoʊ|razón, proporción|The ratio is 3 to 1.|i
reach|v.|ritʃ|alcanzar, llegar a|The water reaches 100 °C.|g
read|v.|rid|leer|Read the problem carefully.|e
reason|n.|ˈrizən|razón, motivo|What is the reason for the error?|g
receive|v.|rɪˈsiv|recibir|Did you receive my email?|g
reduce|v.|rɪˈdus|reducir|Reduce the speed.|i
reliable|adj.|rɪˈlaɪəbəl|confiable|This sensor is very reliable.|i
remember|v.|rɪˈmɛmbər|recordar|Remember to save your work.|g
remove|v.|rɪˈmuv|quitar, retirar|Remove the battery first.|g
repeat|v.|rɪˈpit|repetir|Repeat the measurement.|e
report|n.|rɪˈpɔrt|informe|Write a lab report.|e
require|v.|rɪˈkwaɪər|requerir|This job requires patience.|g
research|n.|ˈrisɝtʃ|investigación|She does research on batteries.|e
resistance|n.|rɪˈzɪstəns|resistencia (eléctrica)|The resistance is 220 ohms.|i
resistor|n.|rɪˈzɪstər|resistor, resistencia|Add a resistor to protect the LED.|t
result|n.|rɪˈzʌlt|resultado|The result is 42.|e
review|v.|rɪˈvju|repasar, revisar|Review your notes before the test.|e
rotate|v.|ˈroʊˌteɪt|rotar, girar|Rotate the piece 90 degrees.|i
rough|adj.|rʌf|áspero; aproximado|Give me a rough estimate.|g
round|v.|raʊnd|redondear|Round the answer to two decimals.|i
rule|n.|rul|regla (norma)|Follow the safety rules.|g
ruler|n.|ˈrulər|regla (para medir)|Measure it with a ruler.|e
run|v.|rʌn|correr; ejecutar|Run the code again.|t
safety|n.|ˈseɪfti|seguridad|Safety comes first.|i
sample|n.|ˈsæmpəl|muestra|Take a sample of the water.|i
save|v.|seɪv|guardar; ahorrar|Save the file every ten minutes.|t
scale|n.|skeɪl|escala; balanza|The drawing is at a 1:50 scale.|i
schedule|n.|ˈskɛdʒul|horario|My schedule is full on Mondays.|e
screen|n.|skrin|pantalla|Look at the screen.|t
screw|n.|skru|tornillo|Turn the screw clockwise.|i
screwdriver|n.|ˈskruˌdraɪvər|destornillador|I need a small screwdriver.|i
search|v.|sɝtʃ|buscar|Search for the word online.|t
semester|n.|sɪˈmɛstər|semestre|This semester I take five courses.|e
sensor|n.|ˈsɛnsər|sensor|The sensor detects light.|t
set up|phr.|ˈsɛt ˈʌp|montar, configurar|Set up the experiment.|i
shape|n.|ʃeɪp|forma|What shape is it?|i
share|v.|ʃɛr|compartir|Share your notes with the group.|g
signal|n.|ˈsɪɡnəl|señal|The signal is very weak.|t
simple|adj.|ˈsɪmpəl|sencillo, simple|Start with a simple example.|g
since|prep.|sɪns|desde|I have studied here since 2024.|g
size|n.|saɪz|tamaño|What size is the screw?|g
skill|n.|skɪl|habilidad|Drawing is a useful skill.|g
slope|n.|sloʊp|pendiente|The slope of the line is 2.|i
software|n.|ˈsɔftˌwɛr|software, programas|We use software to design parts.|t
solar panel|n.|ˈsoʊlər ˈpænəl|panel solar|The solar panel charges the battery.|i
solid|n.|ˈsɑlɪd|sólido|Ice is a solid.|i
solution|n.|səˈluʃən|solución|Mix the solution well.|i
solve|v.|sɑlv|resolver|Solve for x.|i
sound|n.|saʊnd|sonido|Sound travels through air.|i
source|n.|sɔrs|fuente|Connect the voltage source.|i
spare|adj.|spɛr|de repuesto|Keep a spare fuse.|i
speed|n.|spid|rapidez, velocidad|The speed is 20 m/s.|i
spend|v.|spɛnd|gastar; pasar (tiempo)|I spend two hours on homework.|g
spring|n.|sprɪŋ|resorte; primavera|The spring stretches 2 cm.|i
square|n.|skwɛr|cuadrado|Draw a square of 4 cm.|i
steel|n.|stil|acero|The frame is made of steel.|i
step|n.|stɛp|paso|Follow each step.|g
store|v.|stɔr|almacenar, guardar|The battery stores energy.|t
strength|n.|strɛŋkθ|resistencia, fuerza|Steel has high strength.|i
stress|n.|strɛs|esfuerzo (mecánico); estrés|The stress in the beam is high.|i
structure|n.|ˈstrʌktʃər|estructura|The structure must be stable.|i
subject|n.|ˈsʌbdʒɪkt|materia, asignatura|My favorite subject is math.|e
subtract|v.|səbˈtrækt|restar|Subtract 5 from 12.|i
suggest|v.|səɡˈdʒɛst|sugerir|I suggest a different method.|g
sum|n.|sʌm|suma|The sum of the angles is 180°.|i
supply|n.|səˈplaɪ|suministro, fuente|Turn off the power supply.|i
surface|n.|ˈsɝfɪs|superficie|The surface is smooth.|i
switch|n.|swɪtʃ|interruptor|Turn on the switch.|t
system|n.|ˈsɪstəm|sistema|Solve the system of equations.|i
table|n.|ˈteɪbəl|tabla; mesa|Fill in the table.|e
take|v.|teɪk|tomar|Take a break after 25 minutes.|g
tank|n.|tæŋk|tanque|The tank holds 500 liters.|i
teacher|n.|ˈtitʃər|profesor, profesora|The teacher explains the topic.|e
temperature|n.|ˈtɛmpərətʃər|temperatura|The temperature is 25 °C.|i
tension|n.|ˈtɛnʃən|tensión (mecánica)|The tension in the rope is 50 N.|i
test|n.|tɛst|prueba, examen|We have a test on Monday.|e
theory|n.|ˈθiəri|teoría|Learn the theory, then practice.|e
though|conj.|ðoʊ|aunque|It's hard, though interesting.|g
through|prep.|θru|a través de|Current flows through the wire.|g
tight|adj.|taɪt|apretado, ajustado|Make sure the nut is tight.|i
tool|n.|tul|herramienta|A wrench is a useful tool.|i
topic|n.|ˈtɑpɪk|tema|Today's topic is gravity.|e
torque|n.|tɔrk|torque, par de torsión|Apply more torque to the bolt.|i
total|n.|ˈtoʊtəl|total|The total is 150.|g
tough|adj.|tʌf|duro, difícil|The final exam was tough.|g
transfer|v.|trænsˈfɝ|transferir|Heat transfers by conduction.|i
try|v.|traɪ|intentar|Try again!|g
turn off|phr.|ˈtɝn ˈɔf|apagar|Turn off the lights.|g
turn on|phr.|ˈtɝn ˈɑn|encender|Turn on the computer.|g
understand|v.|ˌʌndərˈstænd|entender|Do you understand the problem?|e
unit|n.|ˈjunɪt|unidad|The unit of force is the newton.|i
until|prep.|ənˈtɪl|hasta|Wait until it cools down.|g
update|n.|ˈʌpˌdeɪt|actualización|Install the latest update.|t
useful|adj.|ˈjusfəl|útil|This formula is very useful.|g
usually|adv.|ˈjuʒuəli|normalmente|I usually study in the morning.|g
value|n.|ˈvælju|valor|Find the value of x.|i
valve|n.|vælv|válvula|Close the valve.|i
variable|n.|ˈvɛriəbəl|variable|Define a variable for time.|i
vector|n.|ˈvɛktər|vector|Velocity is a vector.|i
voltage|n.|ˈvoʊltɪdʒ|voltaje, tensión eléctrica|The voltage is 5 volts.|i
volume|n.|ˈvɑljum|volumen|Find the volume of the cube.|i
wait|v.|weɪt|esperar|Wait a minute, please.|g
warn|v.|wɔrn|advertir|The sign warns about high voltage.|g
waste|n.|weɪst|desperdicio, residuo|Reduce waste in the factory.|i
wave|n.|weɪv|onda; ola|Sound is a wave.|i
weak|adj.|wik|débil|The signal is weak.|g
weight|n.|weɪt|peso|Weight depends on gravity.|i
weld|v.|wɛld|soldar|They weld the two plates together.|i
wheel|n.|wil|rueda|The wheel turns faster.|i
whether|conj.|ˈwɛðər|si (entre dos opciones)|I don't know whether it works.|g
while|conj.|waɪl|mientras|Listen while you read.|g
width|n.|wɪdθ|ancho|The width is 30 cm.|i
wire|n.|ˈwaɪər|cable, alambre|Cut a piece of wire.|t
wood|n.|wʊd|madera|The table is made of wood.|i
work|n.|wɝk|trabajo|Work equals force times distance.|i
worth|adj.|wɝθ|que vale la pena|This course is worth it.|g
wrench|n.|rɛntʃ|llave (inglesa)|Tighten it with a wrench.|i
write|v.|raɪt|escribir|Write your name at the top.|e
yet|adv.|jɛt|todavía, aún|I haven't finished yet.|g
yield|n.|jild|rendimiento; fluencia|The yield of the reaction is 80%.|i
zero|n.|ˈzɪroʊ|cero|Set the scale to zero.|i
`;

export const DICTIONARY: DictEntry[] = RAW.trim()
  .split("\n")
  .map((line) => {
    const [en, pos, ipa, es, ex, topic] = line.split("|");
    return { id: en.toLowerCase().replace(/[^a-z]+/g, "-"), en, pos: pos as PartOfSpeech, ipa, es, ex, topic: topic as DictTopic };
  });

/** Quita tildes y pasa a minúsculas para buscar sin importar acentos. */
export function fold(s: string) {
  return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}
