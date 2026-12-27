/* Contenu du cours. Conventions :
   '      après une voyelle cyrillique = accent tonique (converti en accent aigu à l'affichage)
   {m/f}  forme masculine / féminine de la personne qui apprend
   lignes « bulgare | français | note »
   exercices : ['c', phrase à trou, 'bonne|fausse|fausse', traduction, explication]
               ['s', situation, 'bonne|fausse|fausse', explication]
   dialogues (D : un seul, ou une liste) : ['n', bulgare, français] ou ['y', consigne, 'bonne|fausse|fausse', français, explication] */

const LETTERS = `А а|a|comme « papa »|ма'ма|maman
К к|k|comme « café »|кака'о|cacao
М м|m|comme « mer »|ма'ма|maman
О о|o|comme « moto »|кака'о|cacao
Т т|t|comme « table »|те'ма|thème
Е е|è|comme « mère »|коме'та|comète
В в|v|ressemble à B, se lit V|вре'ме|temps
Н н|n|ressemble à H, se lit N|екра'н|écran
Р р|r|ressemble à P, c’est un R roulé|метро'|métro
С с|s|ressemble à C, toujours S|ма'са|table
У у|ou|ressemble à y, se lit OU|у'тре|demain
Х х|h|ressemble à X, un H bien soufflé|ху'мор|humour
Б б|b|comme « bus »|би'ра|bière
Г г|g|toujours dur, comme « gare »|га'ра|gare
Д д|d|comme « demain »|вода'|eau
З з|z|comme « zéro »|здра'ве|santé
И и|i|comme « ici »|ви'но|vin
Л л|l|comme « lit »|биле'т|billet
П п|p|comme « pain »|апте'ка|pharmacie
Ф ф|f|comme « feu »|кафе'|café
Ж ж|j|comme « jour »|жена'|femme
Й й|y|comme « yaourt », toujours court|чай|thé
Ц ц|ts|comme « tsar »|це'нтър|centre
Ч ч|tch|comme « tchin »|чай|thé
Ш ш|ch|comme « chat »|ша'пка|bonnet
Щ щ|cht|« ch » + « t » collés|къ'ща|maison
Ъ ъ|eu|un « eu » court, bouche presque fermée|ъ'гъл|coin
Ь ь|(mouille)|muet : ьо se lit « yo »|шофьо'р|conducteur
Ю ю|you|comme « youpi »|ключ|clé
Я я|ya|comme « yaourt »|я'бълка|pomme`;

const UNITS = [
{id:'abc', t:'Lire le cyrillique', bg:"А'збуката", can:'déchiffrer un menu, un panneau, un nom de rue',
 tip:`<p>Le bulgare se lit <b>comme il s’écrit</b> : 30 lettres, un son chacune. Une fois l’alphabet acquis, tu peux lire n’importe quoi à voix haute.</p>
 <p>Le seul piège : <b>six lettres te mentent</b>. В = v, Н = n, Р = r, С = s, У = ou, Х = h.</p>
 <p>L’<b>accent</b> affiché sur les voyelles (вода́) n’est pas écrit dans la vraie vie : il te montre la syllabe à appuyer. Une syllabe mal placée, et on ne te comprend plus.</p>`,
 L:[
 ['Les lettres amies', `ма'ма|maman
кака'о|cacao
те'ма|thème, sujet
коме'та|comète`, [], 'АКМОТЕ'],
 ['Les faux amis', `метро'|métro
рестора'нт|restaurant
сме'тка|addition, note
у'тре|demain
море'|mer
то'рта|gâteau`, [
 ['s','Sur une porte, tu lis « РЕСТОРАНТ ». Tu prononces :','rèstorant|pèctopaht|rèchtopant','Р = r, С = s, Н = n. Trois faux amis dans un seul mot.']], 'ВНРСУХ'],
 ['Les nouvelles faciles', `би'ра|bière
биле'т|billet, ticket
такси'|taxi
хоте'л|hôtel
апте'ка|pharmacie
ба'нка|banque
Пло'вдив|Plovdiv (deuxième ville du pays)`, [
 ['s','Tu cherches une pharmacie. Quelle enseigne ?',"АПТЕКА|БАНКА|ХОТЕЛ",'П = p. АПТЕКА, souvent avec une croix verte.']], 'БГДЗИЛПФ'],
 ['Les vraies bulgares', `ча'й|thé
це'нтър|centre
площа'д|place (d’une ville)
ключ|clé
къ'ща|maison
Со'фия|Sofia
Бълга'рия|Bulgarie
шофьо'р|conducteur`, [
 ['s','Le nom du pays, « България », se lit :','beulgarya|bilgaria|bolgaraï','Ъ est la lettre bulgare par excellence : un « eu » court et fermé.']], 'ЖЙЦЧШЩЪЬЮЯ'],
 ['Lire dans la rue', `вход|entrée
и'зход|sortie
отво'рено|ouvert
затво'рено|fermé
тоале'тна|toilettes
мъже'|hommes
жени'|femmes
бутни'|poussez (sur une porte)
дръпни'|tirez (sur une porte)
ка'са|caisse
забране'но|interdit
внима'ние|attention`, [
 ['s','Deux portes de toilettes : « МЪЖЕ » et « ЖЕНИ ». Les hommes, c’est :','МЪЖЕ|ЖЕНИ','мъж = homme, жена = femme. Souvent réduit à М et Ж : attention, Ж n’est pas pour « gentlemen » !'],
 ['s','La porte du magasin résiste. Il est écrit « ДРЪПНИ ». Tu :','tires|pousses|repasses demain','дръпни = tire, бутни = pousse.'],
 ['s','Tu lis « ЗАТВОРЕНО » sur la vitrine :','C’est fermé|C’est ouvert|C’est en soldes','отворено = ouvert, затворено = fermé.']]]
 ]},

{id:'salut', t:'Saluer, remercier', bg:"Здраве'й!", can:'saluer, remercier et t’excuser sans hésiter',
 tip:`<p><b>ти ou Вие ?</b> Comme en français : <span lang="bg">ти</span> aux amis et aux jeunes, <span lang="bg">Вие</span> aux inconnus et aux gens plus âgés. D’où les paires <span lang="bg">здравей / здравейте</span>, <span lang="bg">извинявай / извинете</span>.</p>
 <p><b>La tête dit l’inverse.</b> Beaucoup de Bulgares balancent la tête de gauche à droite pour <span lang="bg">да</span> (oui) et la lèvent d’un coup sec pour <span lang="bg">не</span> (non). Fie-toi au mot, pas au geste.</p>
 <p><b><span lang="bg">моля</span></b> sert à tout : « s’il vous plaît », « je vous en prie » et, avec un ton de question, « pardon ? ».</p>`,
 L:[
 ['Bonjour, au revoir', `здраве'й|salut (à quelqu’un que tu tutoies)
здраве'йте|bonjour (poli, ou à plusieurs)
добро' у'тро|bonjour (le matin)
до'бър ден|bonjour (en journée)
до'бър ве'чер|bonsoir (en arrivant)
ча'о|ciao
дови'ждане|au revoir
ле'ка нощ|bonne nuit
ху'бав ден|bonne journée`, [
 ['s','Il est 9 h, tu entres dans une petite boulangerie. Tu dis :',"Добро' у'тро!|Ле'ка нощ!|Дови'ждане!",'Jusqu’à 10 h environ, добро утро. Ensuite, добър ден.'],
 ['s','Il est 23 h, tu quittes tes amis pour aller dormir :',"Ле'ка нощ!|До'бър ве'чер!|До'бър ден!",'добър вечер se dit en arrivant. En partant, лека нощ (ou лека вечер plus tôt dans la soirée).']]],
 ['Merci, pardon', `мо'ля|s’il te plaît, je t’en prie|avec un ton de question : « pardon ? »
благодаря'|merci
мерси'|merci (décontracté, très courant)
ня'ма защо'|de rien
извине'те|excusez-moi
извиня'вай|excuse-moi
съжаля'вам|je suis désolé(e)
заповя'дайте|tenez, je vous en prie, entrez|on te le dira dix fois par jour
ня'ма пробле'м|pas de problème`, [
 ['s','Le serveur pose ton café et dit « Заповядайте ». Il te dit :','Voilà, tenez|Ça fait combien ?|Vous avez fini ?','заповядайте accompagne tout ce qu’on te donne, et sert aussi à t’inviter à entrer.'],
 ['s','Tu n’as pas entendu ce qu’on vient de te dire. Un seul mot suffit :',"Мо'ля?|Ча'о?|Благодаря'?",'моля? = pardon ? Beaucoup plus naturel qu’un « quoi ? ».'],
 ['s','Tu veux passer dans un tram bondé :',"Извине'те!|Ня'ма защо'!|До'бър ден!",'извинете pour s’excuser d’avance, ou pour interpeller quelqu’un.']]],
 ['Oui, non, ça va ?', `да|oui
не|non
мо'же би|peut-être
Как си?|comment ça va ? (tu)
Как сте?|comment allez-vous ?
Добре' съм|je vais bien
го'ре-до'лу|comme ci comme ça|mot à mot « en haut, en bas »
А ти'?|et toi ?
вси'чко е наре'д|tout va bien, tout est en ordre
добре' {дошъ'л/дошла'}|bienvenue (qu’on te dit)`, [
 ['s','Tu demandes si la place est libre. L’homme balance la tête de gauche à droite en disant « Да ». Ça veut dire :','Oui, elle est libre|Non, elle est prise|Il n’a pas compris','C’est le hochement bulgare du oui. Écoute toujours le mot.'],
 ['c',"Добре' _, благодаря'. А ти?","съм|си|е",'Je vais bien, merci. Et toi ?','съм = je suis, си = tu es, е = il/elle est.'],
 ['s','La guichetière te dit « Как сте? ». Tu réponds :',"Добре' съм, а Ви'е?|Добре' съм, а ти'?|Го'ре-до'лу си.",'Elle te vouvoie, tu la vouvoies : а Вие?']]]
 ],
 D:{t:'Ta voisine sur le palier', who:"Съсе'дката", l:[
 ['n',"Добро' у'тро!",'Bonjour !'],
 ['y','Réponds poliment.',"Добро' у'тро!|Ле'ка нощ!|Дови'ждане!",'Bonjour !','On renvoie simplement la même salutation.'],
 ['n',"Как сте?",'Comment allez-vous ?'],
 ['y','Dis que ça va et retourne la question.',"Добре' съм, благодаря'. А Ви'е?|Добре' съм. А ти'?|Мо'ля, дови'ждане.",'Je vais bien, merci. Et vous ?','Elle a dit « сте » : elle te vouvoie, donc « а Вие? ».'],
 ['n',"И аз съм добре'. Заповя'дайте, ба'ница!",'Moi aussi. Tenez, de la banitsa !'],
 ['y','Remercie-la chaleureusement.',"Благодаря' мно'го!|Ня'ма защо'!|Съжаля'вам!",'Merci beaucoup !','няма защо, c’est elle qui le dira.'],
 ['n',"Ня'ма защо'. Ху'бав ден!",'De rien. Bonne journée !'],
 ['y','Prends congé.',"Дови'ждане!|До'бър ден!|Здраве'йте!",'Au revoir !','добър ден ressemble à « bonne journée », mais c’est « bonjour » : on le dit en arrivant.']]}},

{id:'moi', t:'Se présenter', bg:"Ка'звам се…", can:'dire qui tu es, d’où tu viens, et demander qu’on ralentisse',
 tip:`<p><b>Être</b>, le verbe le plus utile : <span lang="bg">аз съм, ти си, той/тя е, ние сме, вие сте, те са</span>.</p>
 <p>Le pronom saute souvent, mais <span lang="bg">съм</span> ne commence jamais une phrase : <span lang="bg">Аз съм от Франция</span> ou <span lang="bg">От Франция съм</span>.</p>
 <p><b>Poser une question</b> : glisse <span lang="bg"><b>ли</b></span> juste après le mot qui t’intéresse. <span lang="bg">Говориш английски</span> → <span lang="bg">Говориш <b>ли</b> английски?</span></p>`,
 L:[
 ['Je m’appelle', `Ка'звам се…|je m’appelle…
Как се ка'зваш?|comment tu t’appelles ?
Как се ка'звате?|comment vous appelez-vous ?
Прия'тно ми е|enchanté(e)
аз съм|je suis
ти си|tu es
той|il, lui
тя|elle
Това' е мой прия'тел|c’est un ami`, [
 ['c',"Как _ ка'зваш?","се|си|съм",'Comment tu t’appelles ?','казвам се = « je me dis » : le се ne bouge pas, quelle que soit la personne.'],
 ['c',"Ти от Со'фия ли _?","си|съм|сте",'Tu es de Sofia ?','ти → си. Et ли se met juste après « от София », le mot sur lequel porte la question.'],
 ['s','On te présente la mère d’un ami. Après son prénom, tu dis :',"Прия'тно ми е.|Как си?|Ча'о.",'приятно ми е = enchanté(e). Et как си? serait trop familier avec elle.']]],
 ['D’où tu viens', `Откъде' си?|tu viens d’où ?
От Швейца'рия съм|je viens de Suisse
Гово'ря фре'нски|je parle français
Живе'я в Швейца'рия|j’habite en Suisse
бъ'лгарин|Bulgare (homme)
бъ'лгарка|Bulgare (femme)
Тук съм на почи'вка|je suis ici en vacances
Тук съм по ра'бота|je suis ici pour le travail
За пръв път съм тук|c’est la première fois que je viens ici`, [
 ['c',"Аз съм _ Швейца'рия.","от|в|до",'Je viens de Suisse.','от = de (origine), в = dans, до = jusqu’à.'],
 ['c',"Живе'я _ Со'фия.","в|от|съм",'J’habite à Sofia.','Pour une ville où l’on est : в.'],
 ['s','Le chauffeur demande « На почивка ли сте? ». Il veut savoir si :','tu es en vacances|tu es fatigué(e)|tu veux faire une pause','почивка, c’est à la fois la pause et les vacances. Avec на … ли сте, il parle de vacances.']]],
 ['Je ne comprends pas', `Гово'ря ма'лко бъ'лгарски|je parle un peu bulgare
Не разби'рам|je ne comprends pas
Не знам|je ne sais pas
По-ба'вно, мо'ля|plus lentement, s’il vous plaît
Мо'же ли да повто'рите?|vous pouvez répéter ?
Какво' зна'чи това'?|qu’est-ce que ça veut dire ?
Как се ка'зва това' на бъ'лгарски?|comment ça se dit en bulgare ?
Гово'рите ли англи'йски?|vous parlez anglais ?
У'ча бъ'лгарски|j’apprends le bulgare`, [
 ['s','Le vendeur parle à toute vitesse. Tu comprends un mot sur trois. Tu dis :',"По-ба'вно, мо'ля.|Ня'ма пробле'м.|Дови'ждане.",'бавно = lentement, по-бавно = plus lentement. Avec un sourire, ça marche toujours.'],
 ['c',"Гово'рите _ фре'нски?","ли|да|се",'Vous parlez français ?','ли transforme n’importe quelle phrase en question.'],
 ['s','Tu montres un plat inconnu dans une vitrine et tu veux son nom :',"Как се ка'зва това'?|Как се ка'зваш?|Как сте?",'се казва = ça s’appelle. се казваш = tu t’appelles.']]]
 ],
 D:{t:'Vasco, l’ami de Korso', who:"Ва'ско", l:[
 ['n',"Здраве'й! Как се ка'зваш?",'Salut ! Comment tu t’appelles ?'],
 ['y','C’est le vieil ami de ton grand-père. Donne ton prénom (disons Alex) et renvoie la question en le vouvoyant.',"Ка'звам се А'лекс. А Ви'е?|Ти си А'лекс. А Ви'е?|Как се ка'зва А'лекс?",'Je m’appelle Alex. Et vous ?','Lui te tutoie, toi tu vouvoies : а Вие?'],
 ['n',"Аз съм Ва'ско, прия'тел на дя'до ти. Прия'тно ми е! В Швейца'рия ли живе'еш?",'Moi c’est Vasco, un ami de ton grand-père. Enchanté ! Tu habites en Suisse ?'],
 ['y','Dis oui.',"Да, живе'я в Швейца'рия.|Да, живе'еш в Швейца'рия.|Да, живе'я без Швейца'рия.",'Oui, j’habite en Suisse.','живея = j’habite, живееш = tu habites.'],
 ['n',"Гово'риш мно'го добре' бъ'лгарски!",'Tu parles très bien bulgare !'],
 ['y','Reste modeste : juste un peu, tu apprends.',"Са'мо ма'лко, о'ще у'ча.|Не, не гово'ря фре'нски.|Не зна'м бъ'лгарин.",'Juste un peu, j’apprends encore.','само малко = seulement un peu.'],
 ['n',"На почи'вка ли си тук?",'Tu es ici en vacances ?'],
 ['y','Dis oui, tu es chez ton grand-père.',"Да, при дя'до съм.|Да, от дя'до съм.|Да, аз съм дя'до.",'Oui, je suis chez mon grand-père.','при + une personne = chez quelqu’un.'],
 ['n',"Добре' {дошъ'л/дошла'}!",'Bienvenue !'],
 ['y','Il y a une réponse toute faite :',"Добре' {зава'рил/зава'рила}!|Ня'ма защо'!|Дови'ждане!",'(réponse rituelle à « bienvenue »)','Personne ne te la demandera, mais si tu la sors, tu gagnes la soirée. Благодаря marche aussi.']]}},

{id:'cafe', t:'Café et resto', bg:"В рестора'нта", can:'commander, te débrouiller avec la carte et payer',
 tip:`<p><b>La formule qui marche partout</b> : <span lang="bg">Може ли…?</span> (« je peux avoir… ? »). Plus doux que <span lang="bg">искам</span> (« je veux »).</p>
 <p><b>Trois genres, presque toujours reconnaissables à la fin du mot</b> :</p>
 <ul><li>consonne → masculin : <span lang="bg"><b>един</b> чай</span></li><li>-а / -я → féminin : <span lang="bg"><b>една</b> бира</span></li><li>-о / -е → neutre : <span lang="bg"><b>едно</b> кафе</span></li></ul>
 <p><b>« Le, la » se colle à la fin</b> : <span lang="bg">сметка</span> → <span lang="bg">сметка<b>та</b></span> (l’addition), <span lang="bg">меню</span> → <span lang="bg">меню<b>то</b></span> (le menu).</p>`,
 L:[
 ['Boire', `кафе'|café
вода'|eau
би'ра|bière
черве'но ви'но|vin rouge
бя'ло ви'но|vin blanc
сок|jus
мля'ко|lait
раки'я|rakia (l’eau-de-vie nationale)|se boit avec une salade, au début du repas
без за'хар|sans sucre
Мо'же ли едно' кафе'?|je peux avoir un café ?
Една' би'ра, мо'ля|une bière, s’il vous plaît`, [
 ['c',"_ би'ра, мо'ля.","Една'|Еди'н|Едно'",'Une bière, s’il vous plaît.','бира finit en -а : féminin.'],
 ['c',"Мо'же ли _ кафе'?","едно'|една'|еди'н",'Je peux avoir un café ?','кафе finit en -е : neutre.'],
 ['c',"_ чай без за'хар, мо'ля.","Еди'н|Една'|Едно'",'Un thé sans sucre, s’il vous plaît.','чай finit par une consonne : masculin.']]],
 ['Manger', `меню'|menu, carte
хляб|pain
шо'пска сала'та|salade chopska (tomates, concombre, fromage)
су'па|soupe
пи'лешко|poulet (dans l’assiette)
сви'нско|porc
ри'ба|poisson
пъ'ржени карто'фи|frites
си'рене|fromage en saumure, type feta
ба'ница|banitsa (feuilleté au fromage)
{Гла'ден/Гла'дна} съм|j’ai faim
{Жа'ден/Жа'дна} съм|j’ai soif`, [
 ['s','Sur la carte, tu cherches un plat sans viande. Tu choisis :',"шо'пска сала'та|сви'нско|пи'лешко",'свинско = porc, пилешко = poulet.'],
 ['s','« Сирене », c’est :','le fromage en saumure, type feta|n’importe quel fromage|de la crème','Le fromage jaune s’appelle кашкавал. Pour un Bulgare, ce sont deux choses différentes.']]],
 ['Commander et payer', `Ма'са за два'ма, мо'ля|une table pour deux, s’il vous plaît
И'скам да поръ'чам|je voudrais commander
Какво' ще ми препоръ'чате?|qu’est-ce que vous me recommandez ?
{Вегетариа'нец/Вегетариа'нка} съм|je suis {végétarien/végétarienne}
без месо'|sans viande
Мно'го е вку'сно|c’est très bon
Сме'тката, мо'ля|l’addition, s’il vous plaît
Мо'же ли с ка'рта?|je peux payer par carte ?
в брой|en espèces
Задръ'жте ре'стото|gardez la monnaie
Наздра'ве!|santé !|en trinquant, regarde dans les yeux
До'бър апети'т|bon appétit`, [
 ['s','Tu as fini et tu veux partir. Au serveur :',"Сме'тката, мо'ля.|Ма'са за два'ма, мо'ля.|До'бър апети'т!",'On demande l’addition : on ne te l’apportera pas d’office.'],
 ['s','Le serveur demande « В брой или с карта? ». Il parle :','du moyen de paiement|de la cuisson|de la table','в брой = en espèces, с карта = par carte.'],
 ['c',"Сме'тка_, мо'ля.","та|то|ът",'L’addition, s’il vous plaît.','Article féminin : -та. сметката.']]]
 ],
 D:{t:'Dîner à deux', who:"Сервитьо'р", l:[
 ['n',"До'бър ве'чер! Заповя'дайте!",'Bonsoir ! Entrez !'],
 ['y','Demande une table pour deux.',"До'бър ве'чер. Ма'са за два'ма, мо'ля.|Сме'тката, мо'ля.|До'бър апети'т!",'Bonsoir. Une table pour deux, s’il vous plaît.','двама = deux personnes.'],
 ['n',"Е'то тук. Какво' ще пи'ете?",'Voilà. Qu’est-ce que vous buvez ?'],
 ['y','Une bière et une eau.',"Една' би'ра и една' вода', мо'ля.|Еди'н би'ра и еди'н вода', мо'ля.|Една' сме'тка и една' ма'са.",'Une bière et une eau, s’il vous plaît.','бира et вода finissent en -а : une seule forme, една.'],
 ['n',"А за я'дене?",'Et pour manger ?'],
 ['y','Demande-lui conseil.',"Какво' ще ми препоръ'чате?|Къде' е тоале'тната?|Ня'ма защо'.",'Qu’est-ce que vous me recommandez ?','La meilleure question à poser dans une taverne, механа.'],
 ['n',"Шо'пска сала'та и кеба'пчета с карто'фи.",'Une salade chopska et des kebaptchés avec des frites.'],
 ['y','Accepte.',"Добре', ще взе'ма това'.|Не, това' е прия'тел.|Мо'ля? Дови'ждане.",'D’accord, je vais prendre ça.','ще взема = je vais prendre.'],
 ['n',"Вку'сно ли бе'ше?",'C’était bon ?'],
 ['y','Dis que c’était très bon et demande l’addition.',"Мно'го вку'сно! Сме'тката, мо'ля.|Мно'го скъ'по! Меню'то, мо'ля.|Мно'го съм. Сме'тката, мо'ля.",'Très bon ! L’addition, s’il vous plaît.','вкусно = bon (au goût).'],
 ['n',"В брой или' с ка'рта?",'En espèces ou par carte ?'],
 ['y','Par carte.',"С ка'рта, мо'ля.|Без ка'рта, мо'ля.|В ка'рта, мо'ля.",'Par carte, s’il vous plaît.','с = avec.']]}},

{id:'prix', t:'Chiffres et argent', bg:"Ко'лко стру'ва?", can:'comprendre un prix à l’oreille et payer',
 tip:`<p><b>Les dizaines</b> : à l’oral, on dit <span lang="bg">единайсет, двайсет, трийсет</span>. Les formes longues (<span lang="bg">единадесет, двадесет</span>) se lisent surtout dans les documents.</p>
 <p><b>Et on colle avec « и »</b> avant le dernier chiffre : <span lang="bg">двайсет <b>и</b> пет</span> = 25, <span lang="bg">сто трийсет <b>и</b> пет</span> = 135.</p>
 <p><b>La monnaie</b> : la Bulgarie est passée à l’euro le 1er janvier 2026. Tu entendras encore parler de <span lang="bg">лева</span> par habitude, et <span lang="bg">стотинки</span> pour les petites pièces.</p>`,
 L:[
 ['De 0 à 10', `ну'ла|zéro
едно'|un (1)
две|deux (2)
три|trois (3)
че'тири|quatre (4)
пет|cinq (5)
шест|six (6)
се'дем|sept (7)
о'сем|huit (8)
де'вет|neuf (9)
де'сет|dix (10)`, [
 ['s','Au comptoir on t’annonce « Седем евро ». Tu sors :','7 €|6 €|8 €','шест 6, седем 7, осем 8 : la fin -ем est commune à 7 et 8, écoute le début.']]],
 ['Jusqu’à 1000', `едина'йсет|onze (11)
двана'йсет|douze (12)
петна'йсет|quinze (15)
два'йсет|vingt (20)
два'йсет и пет|vingt-cinq (25)
три'йсет|trente (30)
четири'йсет|quarante (40)
петдесе'т|cinquante (50)
шейсе'т|soixante (60)
седемдесе'т|soixante-dix (70)
осемдесе'т|quatre-vingts (80)
деветдесе'т|quatre-vingt-dix (90)
сто|cent (100)
две'ста|deux cents (200)
хиля'да|mille (1000)`, [
 ['s','« Петнайсет » ou « петдесет » ? Pour 50 €, on te dit :',"петдесе'т|петна'йсет",'-найсет = 11 à 19. -десет = les dizaines. La confusion coûte 35 €.'],
 ['c',"Три'йсет _ пет е'вро.","и|на|с",'Trente-cinq euros.','Toujours « и » entre la dizaine et l’unité.']]],
 ['Acheter', `Ко'лко стру'ва?|combien ça coûte ?
е'вро|euro
стоти'нки|centimes, petite monnaie
пари'|argent
ре'сто|monnaie rendue
скъ'по|cher
е'втино|pas cher
Мно'го е скъ'по|c’est très cher
банкома'т|distributeur de billets
ка'сова беле'жка|ticket de caisse
дре'бни|petite monnaie (pièces)`, [
 ['s','Tu montres un pot de miel au marché. Pour le prix :',"Ко'лко стру'ва?|Ко'лко е часъ'т?|Как е?",'струва = ça coûte.'],
 ['s','La caissière demande « Имате ли дребни? ». Elle voudrait :','de la petite monnaie|ta carte de fidélité|ta pièce d’identité','дребни = les petites pièces. Réponse courte : да ou нямам.']]]
 ],
 D:{t:'À la boulangerie', who:"Продава'чка", l:[
 ['n',"Здраве'йте, каже'те!",'Bonjour, je vous écoute !'],
 ['y','Demande combien coûte la banitsa.',"Здраве'йте! Ко'лко стру'ва ба'ницата?|Здраве'йте! Къде' е ба'ницата?|Здраве'йте! Как е ба'ницата?",'Bonjour ! Combien coûte la banitsa ?','кажете (« dites ») est LA phrase des commerçants : c’est à toi.'],
 ['n',"Две е'вро.",'Deux euros.'],
 ['y','Prends-en deux.',"Две ба'ници, мо'ля.|Два ба'ница, мо'ля.|Две е'вро, мо'ля.",'Deux banitsas, s’il vous plaît.','Féminin et neutre : две. Le masculin prend два.'],
 ['n',"Че'тири е'вро. Не'що дру'го?",'Quatre euros. Autre chose ?'],
 ['y','C’est tout.',"Не, това' е вси'чко.|Да, дови'ждане.|Не, не е вси'чко.",'Non, c’est tout.','това е всичко = c’est tout.'],
 ['n',"И'мате ли дре'бни?",'Vous avez de la monnaie ?'],
 ['y','Non, seulement vingt euros.',"Не, са'мо два'йсет е'вро.|Да, с ка'рта.|Не, двана'йсет е'вро.",'Non, seulement vingt euros.','двайсет = 20, дванайсет = 12.'],
 ['n',"Ня'ма пробле'м. Е'то ре'стото. Да ви е сла'дко!",'Pas de souci. Voilà la monnaie. Régalez-vous !'],
 ['y','Remercie et souhaite une bonne journée.',"Благодаря', ху'бав ден!|Благодаря', ле'ка нощ!|Наздра'ве!",'Merci, bonne journée !','да ви е сладко : « régalez-vous », dit à quelqu’un qui va manger.']]}},

{id:'route', t:'Se déplacer', bg:"Къде' е га'рата?", can:'demander ton chemin, prendre un taxi, un bus, un train',
 tip:`<p><b>Quatre petits mots</b> : <span lang="bg">в</span> (dans, à), <span lang="bg">на</span> (sur, à), <span lang="bg">от</span> (de), <span lang="bg">до</span> (jusqu’à). Au taxi : <span lang="bg"><b>До</b> гарата, моля</span>.</p>
 <p><b>L’article à la fin, encore</b> : <span lang="bg">гара → гара<b>та</b></span>, <span lang="bg">летище → летище<b>то</b></span>, <span lang="bg">влак → влак<b>ът</b></span> (sujet) ou <span lang="bg">влак<b>а</b></span> (le reste).</p>
 <p><b>Devant в ou ф, « в » devient « във »</b> : <span lang="bg">във Варна</span>. Sinon c’est imprononçable.</p>`,
 L:[
 ['Demander son chemin', `Къде' е…?|où est… ?
Къде' е тоале'тната?|où sont les toilettes ?
наля'во|à gauche
надя'сно|à droite
напра'во|tout droit
тук|ici
там|là-bas
Дале'че ли е?|c’est loin ?
бли'зо|près, proche
пеша'|à pied
на ъ'гъла|au coin (de la rue)
Изгу'бих се|je me suis perdu(e)`, [
 ['s','On t’explique : « Направо и после наляво ». Tu vas :','tout droit, puis à gauche|tout droit, puis à droite|à gauche, puis tout droit','направо = tout droit, после = ensuite, наляво = à gauche.'],
 ['s','Attention, deux mots se ressemblent. « Направо », c’est :','tout droit|à droite|à gauche','направо n’est PAS « à droite » : à droite, c’est надясно.'],
 ['c',"Извине'те, къде' е га'ра_?","та|то|ът",'Excusez-moi, où est la gare ?','гара, féminin : гарата.']]],
 ['Taxi, bus, métro', `автобу'с|bus
влак|train
трамва'й|tramway
спи'рка|arrêt (de bus, de tram)
га'ра|gare
автога'ра|gare routière
лети'ще|aéroport
До лети'щето, мо'ля|à l’aéroport, s’il vous plaît
До це'нтъра, мо'ля|au centre, s’il vous plaît
Спре'те тук, мо'ля|arrêtez-vous ici, s’il vous plaît
задръ'стване|embouteillage`, [
 ['s','Tu montes dans un taxi, direction la gare :',"До га'рата, мо'ля.|От га'рата, мо'ля.|Къде' е га'рата?",'до = jusqu’à.'],
 ['s','Pour Plovdiv en car, tu vas à :',"автога'рата|лети'щето|апте'ката",'автогара = gare routière. Entre villes, le car est souvent plus rapide que le train.']]],
 ['Prendre un billet', `Еди'н биле'т до Пло'вдив|un billet pour Plovdiv
оти'ване и връ'щане|aller-retour
са'мо оти'ване|aller simple
Кога' тръ'гва вла'кът?|quand part le train ?
Кога' присти'га автобу'сът?|quand arrive le bus ?
То'зи автобу'с оти'ва ли до це'нтъра?|ce bus va au centre ?
Къде' да сля'за?|où est-ce que je descends ?
От кой перо'н?|de quel quai ?
Вла'кът закъсня'ва|le train est en retard`, [
 ['c',"Еди'н биле'т _ Ва'рна, мо'ля.","до|от|на",'Un billet pour Varna, s’il vous plaît.','Destination d’un billet : до.'],
 ['s','Au guichet : « Само отиване ли? ». On te demande :','si tu veux un aller simple|si tu pars maintenant|si tu es seul(e)','само = seulement, отиване = aller.'],
 ['c',"Кога' _ вла'кът?","тръ'гва|тръ'гвам|тръ'гваш",'Quand part le train ?','Le train = il : тръгва.']]]
 ],
 D:{t:'Dans le taxi', who:"Шофьо'р", l:[
 ['n',"До'бър ден! Закъде'?",'Bonjour ! On va où ?'],
 ['y','À la gare.',"До га'рата, мо'ля.|От га'рата, мо'ля.|Га'рата е тук.",'À la gare, s’il vous plaît.','закъде? = pour où ? On répond avec до.'],
 ['n',"Добре'. И'ма задръ'стване в це'нтъра.",'D’accord. Il y a des bouchons dans le centre.'],
 ['y','Demande si c’est loin.',"Дале'че ли е?|Надя'сно ли е?|Скъ'по ли е?",'C’est loin ?','далече = loin, близо = près.'],
 ['n',"Не, де'сет мину'ти.",'Non, dix minutes.'],
 ['y','Demande combien ça va coûter.',"Ко'лко ще стру'ва?|Ко'лко е часъ'т?|Ко'лко биле'та?",'Combien ça va coûter ?','ще devant le verbe = futur.'],
 ['n',"О'коло шест е'вро.",'Environ six euros.'],
 ['y','Tu reconnais la rue : fais-le s’arrêter ici.',"Спре'те тук, мо'ля.|Тръ'гвайте, мо'ля.|Пеша' съм, мо'ля.",'Arrêtez-vous ici, s’il vous plaît.','спрете = arrêtez-vous.']]}},

{id:'da', t:'Vouloir, pouvoir, devoir', bg:"И'скам да…", can:'dire ce que tu veux, demander de l’aide, exprimer un besoin',
 tip:`<p><b>L’infinitif n’existe pas en bulgare.</b> « Je veux manger » se dit « je veux que je mange » : <span lang="bg">искам <b>да ям</b></span>. Les deux verbes se conjuguent : <span lang="bg">иска<b>ш</b> да яде<b>ш</b></span> = tu veux manger.</p>
 <p><b>Les terminaisons</b>, presque toujours les mêmes : je <b>-м / -а / -я</b>, tu <b>-ш</b>, il <b>(rien)</b>, nous <b>-ме / -м</b>, vous <b>-те</b>, ils <b>-т</b>.</p>
 <p><b>трябва</b> a deux emplois : <span lang="bg">трябва <b>да</b> + verbe</span> (je dois), <span lang="bg">трябва <b>ми</b> + nom</span> (j’ai besoin de).</p>`,
 L:[
 ['Je veux', `И'скам да ям|je veux manger
И'скам да спя|je veux dormir
Не и'скам|je ne veux pas
Какво' и'скаш?|qu’est-ce que tu veux ?
И'скаш ли кафе'?|tu veux un café ?
И'скаш ли да изле'зем?|tu veux qu’on sorte ?
и'мам|j’ai
ня'мам|je n’ai pas
и'ма|il y a
ня'ма|il n’y a pas`, [
 ['c',"_ ли кафе'?","И'скаш|И'скам|И'скат",'Tu veux un café ?','tu → -ш.'],
 ['c',"И'скам _ спя.","да|ли|се",'Je veux dormir.','да relie deux verbes. C’est le mot-colle du bulgare.'],
 ['s','Tu veux savoir s’il y a du pain. Tu demandes « Има ли хляб? », on répond « Няма ». Donc :','Il n’y en a pas|Il en reste|Ça arrive','има / няма : il y a / il n’y a pas. Tu l’entendras tous les jours.']]],
 ['Je peux', `мо'га|je peux
Не мо'га|je ne peux pas
Мо'же ли?|je peux ? c’est possible ?
Мо'жеш ли да ми помо'гнеш?|tu peux m’aider ?
Мо'же ли да се'дна тук?|je peux m’asseoir ici ?
Мо'же ли да сни'мам?|je peux prendre une photo ?
Мо'жете ли да ми пока'жете?|vous pouvez me montrer ?
Мо'жете ли да го напи'шете?|vous pouvez l’écrire ?`, [
 ['s','Dans un café plein, une chaise est libre à une table occupée :',"Мо'же ли да се'дна тук?|Мо'же ли да сни'мам?|Къде' си?",'Може ли? tout seul, en montrant la chaise, suffit aussi.'],
 ['c',"Мо'жете ли да ми _?","помо'гнете|помо'гна|помо'гнеш",'Vous pouvez m’aider ?','Les deux verbes s’accordent : можете … помогнете.'],
 ['s','Dans une église, tu veux prendre une photo. Tu demandes :',"Мо'же ли да сни'мам?|Мо'же ли да спя?|Мо'же ли с ка'рта?",'снимам = photographier, снимка = une photo.']]],
 ['Je dois, j’ai besoin', `Тря'бва да тръ'гвам|je dois y aller
Тря'бва ми такси'|j’ai besoin d’un taxi
Тря'бва ми по'мощ|j’ai besoin d’aide
Не тря'бва|il ne faut pas
Ня'мам вре'ме|je n’ai pas le temps
И'мате ли…?|vous avez… ?
заря'дно|chargeur
знам|je sais
мо'же|OK, c’est possible`, [
 ['c',"Тря'бва _ заря'дно.","ми|да|съм",'J’ai besoin d’un chargeur.','трябва ми + nom.'],
 ['c',"Тря'бва _ тръ'гвам.","да|ми|ли",'Je dois y aller.','трябва да + verbe.'],
 ['s','La soirée traîne, tu veux partir poliment :',"Тря'бва да тръ'гвам.|Тря'бва ми такси'?|Не тря'бва.",'La phrase passe-partout pour filer.']]]
 ],
 D:{t:'Batterie à plat', who:"Бари'ста", l:[
 ['n',"Здраве'йте! Какво' ще жела'ете?",'Bonjour ! Que désirez-vous ?'],
 ['y','Demande un café.',"Мо'же ли едно' кафе'?|Мо'га едно' кафе'?|Тря'бва да кафе'.",'Je peux avoir un café ?','може ли (« est-ce possible »), pas мога.'],
 ['n',"Разби'ра се. Не'що дру'го?",'Bien sûr. Autre chose ?'],
 ['y','Demande-lui de l’aide.',"Да, мо'жете ли да ми помо'гнете?|Да, мо'га да ми помо'гна.|Да, и'скам да помо'гна.",'Oui, vous pouvez m’aider ?','помогнете ми = aidez-moi.'],
 ['n',"Да, какво' и'ма?",'Oui, qu’est-ce qu’il y a ?'],
 ['y','Il te faut un chargeur.',"Тря'бва ми заря'дно.|Тря'бва да заря'дно.|Ня'мам вре'ме.",'J’ai besoin d’un chargeur.','Avec un nom : трябва ми.'],
 ['n',"И'мам, заповя'дайте.",'J’en ai un, tenez.'],
 ['y','Demande si tu peux t’asseoir ici.',"Мо'же ли да се'дна тук?|Мо'же ли да спя тук?|И'скаш ли да се'днеш?",'Je peux m’asseoir ici ?','седна = je m’assieds.'],
 ['n',"Да, разби'ра се!",'Oui, bien sûr !']]}},

{id:'temps', t:'L’heure et les rendez-vous', bg:"В ко'лко часа'?", can:'fixer un rendez-vous et comprendre des horaires',
 tip:`<p><b>L’heure</b> : <span lang="bg">в осем часа</span> = à 8 h. La demie : <span lang="bg">осем <b>и половина</b></span>. Avant l’heure : <span lang="bg">девет <b>без</b> пет</span> = 9 h moins 5.</p>
 <p><b>Les jours prennent « в »</b> : <span lang="bg">в петък</span> = vendredi. Devant <span lang="bg">вторник</span>, on dit <span lang="bg"><b>във</b> вторник</span>.</p>
 <p><b>« On se voit »</b> : <span lang="bg">ще се видим</span>. Et <span lang="bg">довечера</span> = ce soir, à ne pas confondre avec <span lang="bg">вчера</span> = hier.</p>`,
 L:[
 ['Quand ?', `днес|aujourd’hui
вче'ра|hier
сега'|maintenant
по-къ'сно|plus tard
сутринта'|le matin
следо'бед|l’après-midi
вечерта'|le soir
дове'чера|ce soir
ра'но|tôt
ве'че|déjà
о'ще|encore`, [
 ['s','Un ami écrit « Довечера? ». Il propose :','ce soir|hier|demain soir','до + вечер : ce soir. вчера, c’est hier.'],
 ['c',"_ бя'х в Со'фия.","Вче'ра|У'тре|Дове'чера",'Hier, j’étais à Sofia.','бях = j’étais. Donc au passé : вчера.']]],
 ['Les jours', `понеде'лник|lundi
вто'рник|mardi
сря'да|mercredi
четвъ'ртък|jeudi
пе'тък|vendredi
съ'бота|samedi
неде'ля|dimanche
се'дмица|semaine
през уике'нда|pendant le week-end`, [
 ['s','Le musée affiche « Почивен ден: понеделник ». Il est fermé :','le lundi|le dimanche|le mercredi','понеделник = lundi, juste après неделя (dimanche).'],
 ['c',"Ще се ви'дим _ пе'тък.","в|на|до",'On se voit vendredi.','Jour précis : в.']]],
 ['Fixer un rendez-vous', `Ко'лко е часъ'т?|quelle heure est-il ?
В ко'лко часа'?|à quelle heure ?
в о'сем часа'|à huit heures
три и полови'на|trois heures et demie
де'сет без пет|dix heures moins cinq
Къде' да се сре'щнем?|où est-ce qu’on se retrouve ?
Ще се ви'дим у'тре|on se voit demain
Закъсня'вам|je suis en retard
И'двам|j’arrive
до у'тре|à demain
до ско'ро|à bientôt`, [
 ['s','« Десет без пет », il est :','9 h 55|10 h 05|10 h 50','десет без пет = dix moins cinq.'],
 ['s','Tu es coincé(e) dans les bouchons. Tu envoies :',"Закъсня'вам, и'двам!|До у'тре!|Ко'лко е часъ'т?",'закъснявам = je suis en retard, идвам = j’arrive.'],
 ['c',"В _ часа' е сре'щата?","ко'лко|кога'|къде'",'À quelle heure est le rendez-vous ?','L’heure se demande avec « combien » : в колко часа.']]]
 ],
 D:{t:'Svetlio t’appelle', who:"Све'тльо", l:[
 ['n',"Здраве'й! И'маш ли вре'ме дове'чера?",'Salut ! Tu as le temps ce soir ?'],
 ['y','Ce soir non, mais demain tu peux.',"Дове'чера не, но у'тре мо'га.|Вче'ра не, но у'тре мо'га.|Дове'чера да, у'тре не.",'Ce soir non, mais demain je peux.','но = mais.'],
 ['n',"Су'пер. В ко'лко часа'?",'Super. À quelle heure ?'],
 ['y','20 h 30 (on dit « huit heures et demie »).',"В о'сем и полови'на.|В о'сем без пет.|В полови'на о'сем.",'À huit heures et demie.','L’heure d’abord, puis и половина.'],
 ['n',"Ста'ва! Къде' да се сре'щнем?",'Ça marche ! On se retrouve où ?'],
 ['y','Devant le théâtre.',"Пред теа'търа.|След теа'търа.|Без теа'търа.",'Devant le théâtre.','пред = devant, след = après, без = sans.'],
 ['n',"Добре', не закъсня'вай!",'OK, ne sois pas en retard !'],
 ['y','Rassure-le et dis à demain.',"Споко'йно, до у'тре!|Споко'йно, до вче'ра!|Закъсня'вам, ле'ка нощ!",'T’inquiète, à demain !','спокойно = tranquille.']]}},

{id:'toit', t:'Hôtel et logement', bg:"И'мам резерва'ция", can:'arriver à l’hôtel et signaler ce qui ne marche pas',
 tip:`<p><b>« J’ai froid », « ça me plaît »</b> : le bulgare dit « il m’est froid ». <span lang="bg">Студено <b>ми</b> е</span> = j’ai froid, <span lang="bg">топло <b>ми</b> е</span> = j’ai chaud, <span lang="bg">лошо <b>ми</b> е</span> = je me sens mal.</p>
 <p>Change le petit mot, change la personne : <span lang="bg"><b>ми</b></span> (moi), <span lang="bg"><b>ти</b></span> (toi), <span lang="bg"><b>му</b></span> (lui), <span lang="bg"><b>ѝ</b></span> (elle). <span lang="bg">Студено ли <b>ти</b> е?</span> = tu as froid ?</p>
 <p><b>Se plaindre en deux mots</b> : <span lang="bg">не работи</span> (ne marche pas). Montre l’objet, dis-le, c’est réglé.</p>`,
 L:[
 ['À la réception', `И'мам резерва'ция|j’ai une réservation
ста'я|chambre
за две но'щи|pour deux nuits
заку'ска|petit-déjeuner
Вклю'чена ли е заку'ската?|le petit-déjeuner est compris ?
Каква' е паро'лата за Wi-Fi?|c’est quoi le mot de passe du wifi ?
Мо'же ли да оста'вя бага'жа си?|je peux laisser mes bagages ?
бага'ж|bagages
паспо'рт|passeport`, [
 ['s','Tu arrives à l’hôtel. Ta première phrase :',"До'бър ден, и'мам резерва'ция.|До'бър ден, и'мам би'ра.|До'бър ден, ня'мам вре'ме.",'имам резервация = j’ai une réservation.'],
 ['c',"Вклю'чена ли е заку'ска_?","та|то|ът",'Le petit-déjeuner est compris ?','закуска, féminin : закуската.']]],
 ['Ça ne marche pas', `Не рабо'ти|ça ne marche pas
Климати'кът не рабо'ти|la clim ne marche pas
Ня'ма то'пла вода'|il n’y a pas d’eau chaude
Ня'ма ток|il n’y a pas d’électricité
Счу'пено е|c’est cassé
Мно'го е шу'мно|c’est très bruyant
Студе'но ми е|j’ai froid
То'пло ми е|j’ai chaud
чи'сто|propre
мръ'сно|sale`, [
 ['s','La douche est glacée. Tu appelles la réception :',"Ня'ма то'пла вода'.|То'пло ми е.|Ня'ма ток.",'топла вода = eau chaude.'],
 ['c',"Студе'но _ е.","ми|съм|аз",'J’ai froid.','Pas « аз съм студено » : on dit « il m’est froid ».']]],
 ['À la maison', `апартаме'нт|appartement
ку'хня|cuisine
ба'ня|salle de bains
легло'|lit
ета'ж|étage
асансьо'р|ascenseur
врата'|porte
прозо'рец|fenêtre
на'ем|loyer
съсе'д|voisin`, [
 ['s','Sur une affichette dans l’immeuble : « Асансьорът не работи ». Tu :','prends l’escalier|attends l’ascenseur|sonnes chez le voisin','не работи = ne marche pas.'],
 ['c',"На кой _ живе'еш?","ета'ж|на'ем|ба'ня",'Tu habites à quel étage ?','етаж = étage, наем = loyer.']]]
 ],
 D:{t:'Arrivée à l’hôtel', who:"Рецепциони'ст", l:[
 ['n',"До'бър ве'чер! И'мате ли резерва'ция?",'Bonsoir ! Vous avez une réservation ?'],
 ['y','Oui, pour deux nuits.',"Да, за две но'щи.|Да, за два биле'та.|Да, в две часа'.",'Oui, pour deux nuits.','нощ (nuit) → две нощи.'],
 ['n',"Паспо'рта, мо'ля.",'Votre passeport, s’il vous plaît.'],
 ['y','Tends-le-lui.',"Заповя'дайте.|Ня'ма защо'.|Наздра'ве.",'Tenez.','Quand tu donnes quelque chose : заповядайте.'],
 ['n',"Благодаря'. Ста'я се'дем, вто'ри ета'ж.",'Merci. Chambre sept, deuxième étage.'],
 ['y','Demande si le petit-déjeuner est compris.',"Вклю'чена ли е заку'ската?|Вку'сна ли е заку'ската?|Къде' е сме'тката?",'Le petit-déjeuner est compris ?','включена = incluse.'],
 ['n',"Да, от се'дем до де'сет.",'Oui, de sept à dix heures.'],
 ['y','Dix minutes plus tard, depuis la chambre : la clim ne marche pas.',"Извине'те, климати'кът не рабо'ти.|Извине'те, не рабо'тя тук.|Извине'те, то'пло е ху'баво.",'Excusez-moi, la clim ne marche pas.','не работи pour l’objet ; не работя, ce serait « je ne travaille pas ».'],
 ['n',"Съжаля'вам! Ей сега' и'двам.",'Désolé ! J’arrive tout de suite.']]}},

{id:'achats', t:'Magasins et marché', bg:"На паза'ра", can:'faire tes courses et comparer les prix',
 tip:`<p><b>Plus / le plus</b> : colle <span lang="bg"><b>по-</b></span> ou <span lang="bg"><b>най-</b></span> devant. <span lang="bg">евтино → <b>по-</b>евтино → <b>най-</b>евтино</span> : pas cher, moins cher, le moins cher. Seule exception courante : <span lang="bg">много → <b>повече</b></span> (plus).</p>
 <p><b>L’adjectif s’accorde</b> comme le nom : <span lang="bg">голям (m), голяма (f), голямо (n), големи (pluriel)</span>.</p>
 <p><b>Au marché</b>, on compte en kilos : <span lang="bg">един килограм, половин килограм</span>. Et on goûte avant : <span lang="bg">Може ли да опитам?</span></p>`,
 L:[
 ['Dans un magasin', `магази'н|magasin
Са'мо гле'дам|je regarde seulement
Мо'же ли да про'бвам?|je peux essayer ?
И'мате ли по-голя'м разме'р?|vous avez une taille au-dessus ?
по-ма'лък|plus petit
Ще го взе'ма|je le prends
това'|ça, ceci
торби'чка|sac (plastique)
Не'що дру'го?|autre chose ?
Това' е вси'чко|c’est tout`, [
 ['s','La vendeuse te suit de près. Tu préfères flâner :',"Са'мо гле'дам, благодаря'.|Ще го взе'ма.|Не'що дру'го?",'само гледам = je regarde seulement.'],
 ['s','Le pull est trop serré. Tu demandes :',"И'мате ли по-голя'м разме'р?|И'мате ли по-ма'лък?|Мно'го е е'втино!",'по-голям = plus grand.']]],
 ['Au marché', `еди'н килогра'м дома'ти|un kilo de tomates
полови'н килогра'м|un demi-kilo
кра'ставица|concombre
чу'шка|poivron
лук|oignon
я'бълка|pomme
я'годи|fraises
ди'ня|pastèque
яйца'|œufs
кашкава'л|fromage jaune
ки'село мля'ко|yaourt|mot à mot « lait aigre » : la fierté nationale
плодове'|fruits
зеленчу'ци|légumes`, [
 ['c',"_ килогра'м дома'ти, мо'ля.","Еди'н|Една'|Едно'",'Un kilo de tomates, s’il vous plaît.','килограм finit par une consonne : един.'],
 ['s','« Кисело мляко » au supermarché, c’est :','du yaourt|du lait périmé|de la crème','C’est LE yaourt bulgare. Le lait normal : прясно мляко.']]],
 ['Combien, lequel', `ма'лко|un peu, peu
мно'го|beaucoup, très
О'ще ма'лко|encore un peu
доста'тъчно|assez, suffisant
голя'м|grand
ма'лък|petit
нов|neuf, nouveau
стар|vieux
ху'бав|beau, bon
Кое' е по-е'втино?|lequel est moins cher ?`, [
 ['c',"Това' е _-е'втино.","по|на|до",'C’est moins cher.','по- = plus. по-евтино = « plus bon marché ».'],
 ['s','Le vendeur remplit le sac de cerises, il y en a assez :',"Доста'тъчно, благодаря'!|О'ще ма'лко!|Мно'го ма'лко!",'достатъчно = ça suffit. още малко = encore un peu.']]]
 ],
 D:{t:'Chez le maraîcher', who:"Продава'ч", l:[
 ['n',"Каже'те, мо'ля!",'Je vous écoute !'],
 ['y','Un kilo de tomates.',"Еди'н килогра'м дома'ти, мо'ля.|Една' килогра'м дома'ти, мо'ля.|Еди'н ма'лко дома'ти, мо'ля.",'Un kilo de tomates, s’il vous plaît.','килограм est masculin.'],
 ['n',"Заповя'дайте. Не'що дру'го?",'Voilà. Autre chose ?'],
 ['y','Demande s’il a des fraises.',"И'мате ли я'годи?|И'мам ли я'годи?|И'маш я'годи.",'Vous avez des fraises ?','имате ли…? = avez-vous… ?'],
 ['n',"Да, мно'го са сла'дки. Опи'тайте!",'Oui, elles sont très sucrées. Goûtez !'],
 ['y','Dis qu’elles sont très bonnes et prends-en un demi-kilo.',"Мно'го са вку'сни! Полови'н килогра'м, мо'ля.|Мно'го са вку'сни! Полови'на час, мо'ля.|Мно'го са скъ'пи! Дови'ждане.",'Elles sont délicieuses ! Un demi-kilo, s’il vous plaît.','Pluriel : вкусно → вкусни.'],
 ['n',"О'бщо о'сем е'вро.",'Huit euros en tout.'],
 ['y','Paie et demande un sac.',"Заповя'дайте. Мо'же ли една' торби'чка?|Заповя'дайте. Мо'же ли една' ба'ница?|Мо'же ли без пари'?",'Tenez. Je peux avoir un sac ?','торбичка = petit sac.']]}},

{id:'gens', t:'Discuter avec les gens', bg:"Да си погово'рим", can:'parler de ta famille, de ton boulot, de tes goûts',
 tip:`<p><b>J’aime</b>, deux façons : <span lang="bg">обичам</span> (j’aime fort, d’habitude) et <span lang="bg">харесва <b>ми</b></span> (ça me plaît). <span lang="bg">Харесва ми тук</span> = je me plais ici.</p>
 <p><b>L’âge</b> se dit avec « sur » et « être » : <span lang="bg"><b>На</b> колко години <b>си</b>?</span> – <span lang="bg"><b>На</b> двайсет и пет <b>съм</b></span>.</p>
 <p><b>« Mon, ma »</b> se met souvent après, en version courte : <span lang="bg">сестра <b>ми</b></span> (ma sœur), <span lang="bg">майка <b>ти</b></span> (ta mère).</p>`,
 L:[
 ['La famille', `ма'йка|mère
баща'|père
брат|frère
сестра'|sœur
син|fils
дъщеря'|fille (de ses parents)
деца'|enfants
ба'ба|grand-mère
дя'до|grand-père
прия'тел|ami
прия'телка|amie, copine
И'маш ли бра'тя и сестри'?|tu as des frères et sœurs ?
{Же'нен/Омъ'жена} съм|je suis {marié/mariée}`, [
 ['c',"Това' е сестра' _.","ми|аз|съм",'C’est ma sœur.','Pour la famille : сестра ми, брат ми, майка ми.'],
 ['c',"И'мам _ сестра' и еди'н брат.","една'|еди'н|едно'",'J’ai une sœur et un frère.','сестра : féminin.']]],
 ['Boulot, goûts', `Какво' рабо'тиш?|tu fais quoi dans la vie ?
{Студе'нт/Студе'нтка} съм|je suis {étudiant/étudiante}
На ко'лко годи'ни си?|tu as quel âge ?
Мно'го ми харе'сва тук|je me plais beaucoup ici
Не ми харе'сва|ça ne me plaît pas
Оби'чам му'зика|j’aime la musique
Оби'чам да пъту'вам|j’aime voyager
Какво' оби'чаш да пра'виш?|qu’est-ce que tu aimes faire ?
ра'бота|travail`, [
 ['c',"Харе'сва _ Бълга'рия.","ми|аз|съм",'La Bulgarie me plaît.','« Ça plaît à moi » : харесва ми.'],
 ['c',"_ ко'лко годи'ни си?","На|От|С",'Tu as quel âge ?','L’âge prend на.'],
 ['s','On te demande « Какво работиш? ». La question porte sur :','ton métier|ce que tu fais ce soir|ce qui ne marche pas','работя = travailler (pour quelqu’un) ou fonctionner (pour un objet).']]],
 ['Donner son avis', `интере'сно|intéressant
краси'во|beau, joli
стра'нно|bizarre
Наи'стина ли?|vraiment ?
Ми'сля, че да|je pense que oui
{Съгла'сен/Съгла'сна} съм|je suis d’accord
Прав си|tu as raison (à un homme)|à une femme : права си
защо'|pourquoi
защо'то|parce que
но|mais
Вре'мето е ху'баво|il fait beau
Вали'|il pleut`, [
 ['s','Un ami te raconte un truc incroyable. Tu relances :',"Наи'стина ли?|Вали'.|Прия'тно ми е.",'наистина ли? = vraiment ? Sur un ton surpris, il continue tout seul.'],
 ['c',"Не мо'га, _ рабо'тя.","защо'то|защо'|но",'Je ne peux pas, parce que je travaille.','защо = pourquoi, защото = parce que.']]]
 ],
 D:{t:'Alena veut tout savoir', who:"Але'на", l:[
 ['n',"Здраве'й! Харе'сва ли ти в Со'фия?",'Salut ! Tu te plais à Sofia ?'],
 ['y','Dis que tu te plais beaucoup ici.',"Да, мно'го ми харе'сва тук!|Да, аз харе'сва мно'го.|Да, мно'го съм тук.",'Oui, je me plais beaucoup ici !','харесва ми, toujours.'],
 ['n',"Кое' ти харе'сва най-мно'го?",'Qu’est-ce qui te plaît le plus ?'],
 ['y','Les gens et la nourriture.',"Хо'рата и храна'та.|Врата'та и на'емът.|Вче'ра и у'тре.",'Les gens et la nourriture.','хора = gens, храна = nourriture.'],
 ['n',"И какво' оби'чаш да пра'виш?",'Et qu’est-ce que tu aimes faire ?'],
 ['y','Voyager et manger de la banitsa.',"Оби'чам да пъту'вам и да ям ба'ница.|Оби'чаш да пъту'ваш и да яде'ш ба'ница.|Оби'чам да пъту'ваш и да яде'ш ба'ница.",'J’aime voyager et manger de la banitsa.','Tous les verbes sont à « je » : обичам, пътувам, ям.'],
 ['n',"А как е Е'ва?",'Et comment va Eva ?'],
 ['y','Ta mère va bien.',"Ма'ма е добре', благодаря'.|Ма'ма съм добре', благодаря'.|Ма'ма си добре', благодаря'.",'Maman va bien, merci.','съм = je suis, си = tu es, е = il ou elle est.']]}},

{id:'fam', t:'Chez Korso, en famille', bg:"При дя'до", can:'arriver dans la famille, tenir à table et garder le contact',
 tip:`<p><b>Chez quelqu’un</b>, c’est <span lang="bg"><b>при</b></span> : <span lang="bg">при дядо</span> (chez grand-père), <span lang="bg">при Светльо</span> (chez Svetlio). Pour un lieu, on garde <span lang="bg">в</span> : <span lang="bg">в Карнобат</span>.</p>
 <p><b>« De »</b> se dit <span lang="bg"><b>на</b></span> : <span lang="bg">баницата <b>на</b> мама</span> = la banitsa de maman.</p>
 <p><b>À table</b>, on te resservira toujours. Dis <span lang="bg">сит съм</span> (<span lang="bg">сита съм</span> au féminin), « je n’ai plus faim », deux fois : la première ne compte pas.</p>`,
 L:[
 ['D’où on vient', `Това' е дя'до ми|c’est mon grand-père
{Внук/Вну'чка} съм на Ко'рсо|je suis {le petit-fils/la petite-fille} de Korso
Ма'йка ми е бъ'лгарка|ma mère est bulgare
Дя'до ми е от Карноба'т|mon grand-père vient de Karnobat
Той бе'ше фо'кусник|il était magicien
Вси'чки го позна'ват|tout le monde le connaît
Се'лото ни е Медко'вец|notre village, c’est Medkovets
братовче'д|cousin
братовче'дка|cousine
родни'ни|la famille, les proches`, [
 ['s','Au village, un ancien te demande « Чий си ти? », mot à mot « tu es à qui ? ». Il veut savoir :','de quelle famille tu es|quel âge tu as|où tu vas','La question classique des villages (à une fille : Чия си ти?). Donne le prénom de ton grand-père et tout s’éclaire.'],
 ['c',"Дя'до ми е _ Карноба'т.","от|при|на",'Mon grand-père vient de Karnobat.','от = de, pour l’origine.'],
 ['c',"Това' е дя'до _.","ми|аз|съм",'C’est mon grand-père.','Comme майка ми et сестра ми : le petit mot vient après.']]],
 ['On arrive', `Вле'з!|entre !
Ела' тук|viens ici
Седни'|assieds-toi
Ко'лко си {пора'снал/пора'снала}!|comme tu as grandi !
Как пъту'ва?|tu as fait bon voyage ?
{Уморе'н/Уморе'на} съм|je suis {fatigué/fatiguée}
Мно'го ми ли'псваше|tu m’as beaucoup manqué
По'здрави от ма'ма|tu as le bonjour de maman
Вси'чки са добре'|tout le monde va bien
при дя'до|chez grand-père`, [
 ['c',"Аз съм _ дя'до.","при|в|от",'Je suis chez grand-père.','Chez quelqu’un : при. Dans un lieu : в.'],
 ['s','Alena te serre dans ses bras, vous ne vous êtes pas vus depuis un an. Tu lui dis :',"Мно'го ми ли'псваше!|Мно'го е скъ'по!|Вси'чки са тук!",'липсваш ми = tu me manques, липсваше ми = tu m’as manqué.'],
 ['s','Tu arrives sans ta mère. Tu transmets son bonjour :',"По'здрави от ма'ма!|По'здрави на ма'ма!|Ма'ма е ба'ница!",'от мама = de la part de maman, на мама = à maman.']]],
 ['À table avec Korso', `шо'пската сала'та на дя'до|la salade chopska de grand-père
ба'ницата на ма'ма|la banitsa de maman
ма'лко раки'я|un peu de rakia
Яж!|mange !
Вземи' си о'ще|reprends-en
{Сит/Си'та} съм|je n’ai plus faim
Сти'га ми, благодаря'|ça me suffit, merci
Прея'дох|j’ai trop mangé
Не пи'я алкохо'л|je ne bois pas d’alcool
Да ти помо'гна ли?|je t’aide ?
Най-вку'сната ба'ница!|la meilleure des banitsas !`, [
 ['c',"ба'ницата _ ма'ма","на|от|при",'la banitsa de maman','« De » = на.'],
 ['s','On te ressert pour la troisième fois. Tu n’en peux plus :',"{Сит/Си'та} съм, благодаря'!|{Гла'ден/Гла'дна} съм, благодаря'!|Вземи' си о'ще!",'сит съм / сита съм = je n’ai plus faim. Répète-le, on insistera.'],
 ['s','Korso te tend un verre de rakia et tu n’en veux pas :',"Благодаря', не пи'я алкохо'л.|Благодаря', не съм {гла'ден/гла'дна}.|Благодаря', прея'дох.",'пия = je bois. Trinque quand même avec ton jus.'],
 ['s','La table est à débarrasser. Tu te lèves et tu proposes :',"Да ти помо'гна ли?|Да ми помо'гнеш ли?|Да се'днем ли?",'да ти помогна ли? = je t’aide ?']]],
 ['Garder le contact', `Аз съм!|c’est moi !
Защо' не отгова'ряш?|pourquoi tu ne réponds pas ?
Видя' ли съобще'нието ми?|tu as vu mon message ?
Пи'сах ти в WhatsApp|je t’ai écrit sur WhatsApp
Пра'тих ти сни'мка|je t’ai envoyé une photo
Той чете', но не отгова'ря|il lit, mais il ne répond pas
Обади' се на дя'до|appelle grand-père
Кога' ще до'йдеш пак?|tu reviens quand ?
Ще до'йда през ля'тото|je viendrai cet été
Целу'вки на вси'чки|bisous à tous
Пази' се|prends soin de toi`, [
 ['s','Korso a lu ton message, les deux coches sont bleues, et toujours rien. Tu l’appelles :',"Защо' не отгова'ряш?|Кога' отва'ряте?|Къде' е сме'тката?",'отговарям = répondre. Avec lui, mieux vaut appeler.'],
 ['c',"Обади' _ на дя'до.","се|си|ми",'Appelle grand-père.','обаждам се = téléphoner, toujours avec се.'],
 ['c',"Ще до'йда _ ля'тото.","през|при|от",'Je viendrai cet été.','Une saison : през лятото, през зимата.']]]
 ],
 D:[{t:'À table chez Korso', who:"Ко'рсо", l:[
 ['n',"Добре' {дошъ'л/дошла'}! Ела', ела'!",'Bienvenue ! Viens, viens !'],
 ['y','Réponds comme il faut.',"Добре' {зава'рил/зава'рила}, дя'до!|Добре' {дошъ'л/дошла'}, дя'до!|Дови'ждане, дя'до!",'Merci pour l’accueil, grand-père !','добре дошъл appelle toujours добре заварил, et добре дошла, добре заварила.'],
 ['n',"Ко'лко си {пора'снал/пора'снала}! Как пъту'ва?",'Comme tu as grandi ! Tu as fait bon voyage ?'],
 ['y','Oui, mais tu es fatigué(e).',"Добре', но съм {уморе'н/уморе'на}.|Добре', но си {уморе'н/уморе'на}.|Добре', но съм {сит/си'та}.",'Oui, mais je suis {fatigué/fatiguée}.','съм = je suis, си = tu es.'],
 ['n',"Седни'! И'ма шо'пска сала'та и кеба'пчета.",'Assieds-toi ! Il y a de la salade chopska et des kebaptchés.'],
 ['y','Dis que tu as très faim.',"Мно'го съм {гла'ден/гла'дна}!|Мно'го съм {сит/си'та}!|Мно'го съм {жа'ден/жа'дна}!",'J’ai très faim !','гладен = qui a faim, жаден = qui a soif, сит = rassasié.'],
 ['n',"А'йде, наздра'ве!",'Allez, santé !'],
 ['y','Trinque avec lui, les yeux dans les yeux.',"Наздра'ве, дя'до!|Ня'ма защо', дя'до!|Чести'та ба'ня, дя'до!",'Santé, grand-père !','честита баня, c’est pour qui sort de la douche.'],
 ['n',"Вземи' си о'ще!",'Reprends-en !'],
 ['y','Tu n’en peux plus, mais c’était très bon.',"{Сит/Си'та} съм! Мно'го е вку'сно!|{Гла'ден/Гла'дна} съм! Мно'го е вку'сно!|{Сит/Си'та} си! Мно'го е скъ'по!",'Je n’ai plus faim ! C’est très bon !','Un compliment avec le refus, et personne ne se vexe.'],
 ['n',"А ба'ницата на Е'ва?",'Et la banitsa d’Eva ?'],
 ['y','Là, il reste toujours de la place.',"За не'я ви'наги и'ма мя'сто!|За не'я ни'кога ня'ма мя'сто!|За не'я и'ма такси'!",'Pour elle, il y a toujours de la place !','нея = elle : баница est féminin. винаги = toujours, никога = jamais.']]},
 {t:'Korso ne répond pas', who:"Ко'рсо", l:[
 ['n',"А'ло? Кой е?",'Allô ? C’est qui ?'],
 ['y','Dis que c’est toi.',"Дя'до, аз съм!|Дя'до, ти си!|Дя'до, той е!",'Grand-père, c’est moi !','аз съм = c’est moi.'],
 ['n',"О, здраве'й! Как си?",'Oh, salut ! Comment ça va ?'],
 ['y','Ça va. Demande-lui pourquoi il ne répond pas.',"Добре' съм. Защо' не отгова'ряш?|Добре' съм. Защо' не отгова'рям?|Добре' съм. Защо'то не отгова'ряш?",'Ça va. Pourquoi tu ne réponds pas ?','Tu → -ш : отговаряш. защото, c’est « parce que ».'],
 ['n',"Аз чета' вси'чко!",'Moi, je lis tout !'],
 ['y','Taquine-le : il lit, mais il ne répond pas.',"Чете'ш, но не отгова'ряш!|Чета', но не отгова'рям!|Отгова'ряш, но не чете'ш!",'Tu lis, mais tu ne réponds pas !','Je → чета, tu → четеш.'],
 ['n',"Аз съм във Фе'йсбук! Кога' ще до'йдеш?",'Moi, je suis sur Facebook ! Tu viens quand ?'],
 ['y','Cet été, avec ta mère.',"През ля'тото, с ма'ма.|През ля'тото, без ма'са.|Вче'ра, с ма'ма.",'Cet été, avec maman.','с = avec, без = sans.'],
 ['n',"Су'пер! Ще напра'вя кеба'пчета.",'Super ! Je ferai des kebaptchés.'],
 ['y','Dis-lui qu’il te manque et embrasse-le.',"Ли'псваш ми, дя'до! Целу'вам те!|Ли'псвам ти, дя'до! Помогни' ми!|Ли'псваш ми, дя'до! Не те чу'вам!",'Tu me manques, grand-père ! Je t’embrasse !','липсваш ми = tu me manques, липсвам ти = je te manque.']]}]},

{id:'passe', t:'Raconter au passé', bg:"Какво' пра'ви вче'ра?", can:'raconter ton week-end et ce qui t’est arrivé',
 tip:`<p><b>Le passé de tous les jours</b> (aoriste) : au « je », il finit toujours par <b>-х</b>. <span lang="bg">ходи<b>х</b>, ядо<b>х</b>, видя<b>х</b>, купи<b>х</b></span>. Nous : <b>-хме</b>, vous : <b>-хте</b>, ils : <b>-ха</b>.</p>
 <p><b>Être au passé</b> : <span lang="bg">бях</span> (j’étais), <span lang="bg">беше</span> (tu étais, c’était), <span lang="bg">бяхме</span> (on était).</p>
 <p><b>« Je suis déjà allé »</b> (expérience) : <span lang="bg">бил съм</span> au masculin, <span lang="bg">била съм</span> au féminin.</p>`,
 L:[
 ['C’était comment ?', `бях|j’étais
Бе'ше мно'го ху'баво|c’était très bien
Бя'х в Со'фия|j’étais à Sofia
Къде' бе'ше?|tu étais où ?
Бя'хме на море'|on était à la mer
и'мах|j’avais
ми'налата се'дмица|la semaine dernière
Преди' два дни|il y a deux jours`, [
 ['c',"Вче'ра _ на море'.","бях|съм|ще съм",'Hier, j’étais à la mer.','Passé de съм : бях.'],
 ['s','On te demande « Как беше? » après ton excursion. On veut savoir :','comment c’était|où c’était|quand c’était','как = comment, беше = c’était.']]],
 ['J’ai fait', `Хо'дих на планина'|je suis allé(e) à la montagne
я'дох|j’ai mangé
видя'х|j’ai vu
ку'пих|j’ai acheté
напра'вих|j’ai fait
разбра'х|j’ai compris
забра'вих|j’ai oublié
Загу'бих телефо'на си|j’ai perdu mon téléphone
Какво' пра'ви вче'ра?|tu as fait quoi hier ?`, [
 ['c',"Вче'ра _ ба'ница.","я'дох|ям|ще ям",'Hier, j’ai mangé une banitsa.','ям (je mange) → ядох (j’ai mangé).'],
 ['s','On t’explique la route. Tu as tout compris :',"Разбра'х, благодаря'!|Забра'вих, благодаря'!|Не разби'рам!",'разбрах = j’ai compris (là, à l’instant).']]],
 ['Déjà, jamais', `{Бил/Била'} съм в Пло'вдив|je suis déjà {allé/allée} à Plovdiv
ни'кога|jamais
Ни'кога не съм {опи'твал/опи'твала} раки'я|je n’ai jamais goûté de rakia
Ве'че я'дох|j’ai déjà mangé
Току'-що присти'гнах|je viens d’arriver
Мно'го ми харе'са|ça m’a beaucoup plu
по'сле|ensuite, après
пъ'рво|d’abord`, [
 ['c',"Ни'кога _ съм {бил/била'} тук.","не|ли|ще",'Je ne suis jamais venu(e) ici.','Double négation obligatoire : никога не.'],
 ['s','Ta logeuse veut te resservir. Tu as déjà mangé ailleurs :',"Благодаря', ве'че я'дох.|Благодаря', гла'дно е.|Ни'кога не ям.",'вече = déjà. Prépare-toi, elle insistera.']]]
 ],
 D:{t:'Vasco prend des nouvelles', who:"Ва'ско", l:[
 ['n',"Здраве'й! Как бе'ше уике'ндът?",'Salut ! Alors, ce week-end ?'],
 ['y','C’était génial.',"Бе'ше страхо'тно!|Ще е страхо'тно!|Страхо'тно съм!",'C’était génial !','беше = c’était, ще е = ce sera.'],
 ['n',"Какво' пра'ви?",'Tu as fait quoi ?'],
 ['y','Tu es allé(e) à la montagne.',"Хо'дих на планина'.|Хо'дя на планина'.|Ще хо'дя на планина'.",'Je suis allé(e) à la montagne.','-х final = passé, à la première personne.'],
 ['n',"Ху'баво! Видя' ли ме'чка?",'Chouette ! Tu as vu un ours ?'],
 ['y','Non, mais tu as mangé la banitsa de ta mère.',"Не, но я'дох ба'ницата на ма'ма.|Не, но ям ба'ницата на ме'чката.|Да, ни'кога.",'Non, mais j’ai mangé la banitsa de maman.','Il y a vraiment des ours en Bulgarie, mais ils t’évitent.'],
 ['n',"{Бил/Била'} ли си на Ри'лските езера'?",'Tu es déjà {allé/allée} aux lacs de Rila ?'],
 ['y','Non, jamais.',"Не, ни'кога.|Не, вче'ра.|Да, ни'кога.",'Non, jamais.','никога = jamais.']]}},

{id:'plans', t:'Projets et invitations', bg:"Ха'йде!", can:'inviter, accepter, refuser et t’organiser au téléphone',
 tip:`<p><b>Le futur le plus simple du monde</b> : <span lang="bg"><b>ще</b></span> + le verbe au présent. <span lang="bg">пиша → <b>ще</b> пиша</span>. <span lang="bg">ще</span> ne change jamais.</p>
 <p><b>La négation change tout</b> : pas « не ще » mais <span lang="bg"><b>няма да</b></span>. <span lang="bg">Няма да дойда</span> = je ne viendrai pas.</p>
 <p><b><span lang="bg">Хайде да…</span></b> = « allez, on… ». <span lang="bg">Хайде да ядем</span> : allez, on mange. À l’oral : <span lang="bg">айде</span>.</p>`,
 L:[
 ['Demain', `Ще до'йда|je viendrai
Ня'ма да до'йда|je ne viendrai pas
Ще ви'дим|on verra
Ще ти се оба'дя|je t’appellerai
Ще ти пи'ша|je t’écrirai
Какво' ще пра'виш у'тре?|tu fais quoi demain ?
Ще оти'да на море'|j’irai à la mer
сле'дващата се'дмица|la semaine prochaine`, [
 ['c',"У'тре _ до'йда.","ще|ня'ма|бях",'Je viendrai demain.','ще + verbe = futur.'],
 ['c',"Ня'ма _ до'йда.","да|ще|не",'Je ne viendrai pas.','Futur négatif : няма да.']]],
 ['On sort ?', `ха'йде|allez !|souvent prononcé « айде »
Ха'йде да пи'ем по не'що|allez, on va boire un truc
И'скаш ли да до'йдеш?|tu veux venir ?
Ка'ня те|je t’invite
С удово'лствие|avec plaisir
Ста'ва|ça marche, OK
друг път|une autre fois
Дове'чера не мо'га|ce soir je ne peux pas
Аз че'рпя|c’est moi qui régale
И'двам след де'сет мину'ти|j’arrive dans dix minutes`, [
 ['s','On te propose un café et tu es partant(e) :',"Ста'ва!|Друг път!|Ня'ма!",'става = ça marche. Le « OK » bulgare.'],
 ['s','À la fin du repas, ton ami dit « Аз черпя ». Il :','paie pour tout le monde|veut partager la note|n’a plus d’argent','черпя = j’offre. Au passage, la tradition : c’est celui dont c’est l’anniversaire qui paie.']]],
 ['Au téléphone', `А'ло?|allô ?
Ча'кай ма'лко|attends un peu
Не те чу'вам|je ne t’entends pas
Къде' си?|tu es où ?
Дай ми но'мера си|donne-moi ton numéro
Ня'мам о'бхват|je n’ai pas de réseau
Па'да ми бате'рията|je n’ai presque plus de batterie
Прати' ми лока'ция|envoie-moi ta position
И'маш ли Ва'йбър?|tu as Viber ?|très utilisé en Bulgarie`, [
 ['s','La ligne grésille :',"Не те чу'вам!|Не те и'скам!|Не съм тук!",'чувам = j’entends.'],
 ['s','Tu ne trouves pas le bar. Tu écris :',"Прати' ми лока'ция!|Дай ми сме'тката!|Ка'ня те!",'прати ми = envoie-moi.']]]
 ],
 D:{t:'Week-end à Medkovets', who:"Але'на", l:[
 ['n',"А'ло, здраве'й! Какво' ще пра'виш в съ'бота?",'Allô, salut ! Tu fais quoi samedi ?'],
 ['y','Rien de spécial, pourquoi ?',"Ни'що осо'бено. Защо'?|Ни'що не пра'вих. Защо'?|Вче'ра. Защо'?",'Rien de spécial. Pourquoi ?','нищо особено = rien de spécial.'],
 ['n',"Ха'йде да оти'дем на се'ло, в Медко'вец!",'Allez, on va au village, à Medkovets !'],
 ['y','Accepte avec plaisir et demande l’heure.',"С удово'лствие! В ко'лко часа'?|С удово'лствие! Ко'лко стру'ва?|Друг път! В ко'лко часа'?",'Avec plaisir ! À quelle heure ?','с удоволствие = avec plaisir.'],
 ['n',"Тръ'гваме в се'дем сутринта'.",'On part à sept heures du matin.'],
 ['y','C’est tôt, mais ça marche.',"Мно'го е ра'но, но ста'ва!|Мно'го е къ'сно, но ста'ва!|Мно'го е ра'но, ня'ма да до'йда!",'C’est très tôt, mais ça marche !','рано = tôt, късно = tard.'],
 ['n',"Су'пер! Ще ти пра'тя лока'ция.",'Super ! Je t’envoie la position.'],
 ['y','Tu l’appelleras demain.',"Добре', ще ти се оба'дя у'тре.|Добре', оба'дих ти се у'тре.|Добре', не те чу'вам у'тре.",'OK, je t’appellerai demain.','ще ти се обадя = je t’appellerai.']]}},

{id:'sos', t:'Santé et urgences', bg:"По'мощ!", can:'te faire soigner et réagir en cas de pépin',
 tip:`<p><b>« J’ai mal à… »</b> : <span lang="bg"><b>Боли ме</b></span> + la partie du corps avec l’article. <span lang="bg">Боли ме главата</span> = « me fait mal la tête ». Tu ne connais pas le mot ? <span lang="bg">Боли ме <b>тук</b></span>, en montrant.</p>
 <p><b>Le numéro d’urgence est le 112</b>, partout dans le pays, pour la police, les pompiers et l’ambulance.</p>
 <p><b>À la pharmacie</b>, décris le problème avec <span lang="bg"><b>нещо за…</b></span> (« quelque chose pour… ») : <span lang="bg">нещо за кашлица</span>, pour la toux.</p>`,
 L:[
 ['J’ai mal', `Боли' ме тук|j’ai mal ici
Боли' ме глава'та|j’ai mal à la tête
Боли' ме коре'мът|j’ai mal au ventre
Боли' ме зъб|j’ai mal à une dent
Ло'шо ми е|je me sens mal
И'мам температу'ра|j’ai de la fièvre
{Насти'нал/Насти'нала} съм|je suis {enrhumé/enrhumée}
{Алерги'чен/Алерги'чна} съм към я'дки|je suis allergique aux fruits à coque`, [
 ['c',"Боли' _ глава'та.","ме|съм|аз",'J’ai mal à la tête.','« La tête me fait mal » : боли ме.'],
 ['s','Dans le bus qui serpente, tu vas vomir :',"Ло'шо ми е!|Гла'дно ми е!|Мно'го е ху'баво!",'лошо ми е = je me sens mal. On te laissera sortir vite.']]],
 ['Chez le médecin', `ле'кар|médecin
бо'лница|hôpital
зъболе'кар|dentiste
лека'рство|médicament
реце'пта|ordonnance
Тря'бва ми ле'кар|j’ai besoin d’un médecin
не'що за ка'шлица|quelque chose pour la toux
Ко'лко пъ'ти на ден?|combien de fois par jour ?
ха'пче|comprimé`, [
 ['s','À la pharmacie : « Имате ли рецепта? ». On te demande :','ton ordonnance|ta recette|ta carte de sécu','рецепта, c’est aussi la recette de cuisine, mais pas ici.'],
 ['s','Le pharmacien dit « По едно хапче три пъти на ден ». Tu prends :','un comprimé trois fois par jour|trois comprimés d’un coup|un comprimé tous les trois jours','три пъти на ден = trois fois par jour.']]],
 ['Urgence', `По'мощ!|à l’aide !
поли'ция|police
Обаде'те се на 112|appelez le 112
Откра'днаха ми телефо'на|on m’a volé mon téléphone
Загу'бих си паспо'рта|j’ai perdu mon passeport
И'ма катастро'фа|il y a un accident (de voiture)
пожа'р|incendie
Внима'вай!|attention !
посо'лство|ambassade
Остави' ме на мира'!|laisse-moi tranquille !`, [
 ['s','Quelqu’un s’effondre dans la rue. Tu cries aux passants :',"Обаде'те се на 112!|До'бър апети'т!|Загу'бих се!",'обадете се = appelez.'],
 ['s','Quelqu’un devient lourd dans un bar :',"Остави' ме на мира'!|Ка'ня те!|Наздра'ве!",'Direct et clair, sans être vulgaire.']]]
 ],
 D:{t:'À la pharmacie', who:"Аптека'рка", l:[
 ['n',"До'бър ден! С какво' мо'га да помо'гна?",'Bonjour ! En quoi puis-je vous aider ?'],
 ['y','Mal à la tête et de la fièvre.',"Боли' ме глава'та и и'мам температу'ра.|Боли' ме заку'ската и и'мам ра'бота.|Аз съм глава' и температу'ра.",'J’ai mal à la tête et de la fièvre.','боли ме + имам.'],
 ['n',"Откога'?",'Depuis quand ?'],
 ['y','Depuis hier.',"От вче'ра.|До вче'ра.|У'тре.",'Depuis hier.','от = depuis, à partir de.'],
 ['n',"{Алерги'чен/Алерги'чна} ли сте към не'що?",'Vous êtes allergique à quelque chose ?'],
 ['y','Non, à rien.',"Не, към ни'що.|Не, към вси'чко.|Да, към ни'що.",'Non, à rien.','нищо = rien, всичко = tout.'],
 ['n',"Взи'майте по едно' ха'пче три пъ'ти на ден.",'Prenez un comprimé trois fois par jour.'],
 ['y','Répète pour vérifier et remercie.',"Три пъ'ти на ден, я'сно. Благодаря'!|Три дни, я'сно. Благодаря'!|Три ха'пчета на час, я'сно!",'Trois fois par jour, compris. Merci !','ясно = c’est clair.']]}},

{id:'vrai', t:'Parler comme là-bas', bg:"Ами', ста'ва", can:'suivre une vraie conversation et y mettre ton grain de sel',
 tip:`<p><b>À l’oral, ça se raccourcit</b> : <span lang="bg">какво → <b>кво</b></span>, <span lang="bg">хайде → <b>айде</b></span>, <span lang="bg">трябва → <b>тряа</b></span>, <span lang="bg">ще → <b>ше</b></span>. Reconnais-les, tu n’es pas obligé de les dire.</p>
 <p><b><span lang="bg">бе</span></b> et <b><span lang="bg">абе</span></b> ponctuent tout entre amis : <span lang="bg">Да бе!</span>, <span lang="bg">Абе, слушай…</span> Jamais avec quelqu’un que tu vouvoies.</p>
 <p><b><span lang="bg">ами</span></b> = « ben… » : dis-le pour gagner deux secondes, tu sonneras tout de suite plus bulgare.</p>`,
 L:[
 ['Les petits mots', `ами'|ben, euh
нали'?|hein ? pas vrai ?
зна'чи|donc, bon
всъ'щност|en fait
разби'ра се|bien sûr
то'чно|exactement
я'сно|compris, c’est clair
зави'си|ça dépend
все едно'|peu importe
че'стно|franchement`, [
 ['s','Tu cherches tes mots. Pour meubler :',"Ами'…|То'чно!|Нали'?",'ами = ben, euh.'],
 ['c',"Ху'баво е тук, _?","нали'|ами'|зна'чи",'C’est chouette ici, hein ?','нали? en fin de phrase = n’est-ce pas ?']]],
 ['Entre amis', `Какво' ста'ва?|quoi de neuf ?
Ни'що осо'бено|rien de spécial
Как върви'?|comment ça se passe ?
Ня'ма значе'ние|ça n’a pas d’importance
Споко'йно|tranquille, du calme
Сти'га бе!|arrête, sans blague !
Ле'ле!|oh là là !
Шегу'вам се|je plaisante
Не ми пу'ка|je m’en fiche
страхо'тно|génial`, [
 ['s','Un pote t’appelle : « Кво става? ». Tu réponds :',"Ни'що осо'бено. При теб?|До'бър ден. Как сте?|Не ми пу'ка.",'при теб? = et de ton côté ?'],
 ['s','Ton ami s’excuse d’avoir oublié ton livre. Tu le rassures :',"Ня'ма значе'ние!|Не ми харе'сва!|Сти'га бе!",'няма значение = aucune importance.']]],
 ['Nuancer', `Не съм {си'гурен/си'гурна}|je ne suis pas sûr(e)
Ня'ма как|pas possible, pas moyen
Серио'зно ли?|sérieux ?
ужа'сно|affreux
дано'|pourvu que, j’espère
поня'кога|parfois
ви'наги|toujours
почти'|presque
мо'же би да|peut-être bien que oui
Какво' да се пра'ви|que veux-tu, c’est comme ça`, [
 ['s','« Ще дойдеш ли? » Tu hésites vraiment :',"Не съм {си'гурен/си'гурна}, ще ви'дим.|Да, разби'ра се!|Ня'ма как.",'ще видим = on verra.'],
 ['c',"_ да не вали' у'тре!","Дано'|Почти'|Ви'наги",'Pourvu qu’il ne pleuve pas demain !','дано да… = pourvu que…']]]
 ],
 D:{t:'Svetlio a raté son train', who:"Све'тльо", l:[
 ['n',"Ей, какво' ста'ва?",'Hé, quoi de neuf ?'],
 ['y','Rien de spécial, et toi ?',"Ни'що осо'бено. При теб?|Добре' сте. А Ви'е?|Ня'ма как. При теб?",'Rien de spécial. Et toi ?','Entre amis : при теб?'],
 ['n',"Ами', изпу'снах вла'ка…",'Ben, j’ai raté le train…'],
 ['y','Compatis, étonné(e).',"Ле'ле, серио'зно ли?|Наздра'ве, серио'зно ли?|Страхо'тно, поздравле'ния!",'Oh là là, sérieux ?','леле ! marche pour toutes les surprises, bonnes ou mauvaises.'],
 ['n',"Да. Какво' да се пра'ви, ще взе'ма сле'дващия.",'Ouais. Que veux-tu, je prendrai le suivant.'],
 ['y','Propose un café en attendant.',"Ха'йде да пи'ем по едно' кафе'!|Ха'йде да изпу'снем едно' кафе'!|Взи'май едно' ха'пче!",'Allez, on va boire un café !','хайде да + verbe.'],
 ['n',"Ста'ва! Аз че'рпя.",'Ça marche ! C’est moi qui régale.'],
 ['y','Merci, et la prochaine fois c’est toi.',"Мерси'! Сле'дващия път че'рпя аз.|Мерси'! Вче'ра че'рпя аз.|Мерси'! Ни'кога не че'рпя.",'Merci ! La prochaine fois, c’est moi.','следващия път = la prochaine fois.']]}},

{id:'taxi', t:'Discuter dans le taxi', bg:"В такси'то", can:'papoter avec un chauffeur de Sofia, bouchons et politique compris',
 tip:`<p><b>À Sofia, le chauffeur parle</b> : circulation, prix, politique. Pas besoin de tout suivre. <span lang="bg"><b>Така ли?</b></span> (ah bon ?), <span lang="bg"><b>Така е</b></span> (c’est vrai) et <span lang="bg"><b>Леле!</b></span> (oh là là !) tiennent tout le trajet.</p>
 <p><b>Tu ne veux pas parler politique ?</b> <span lang="bg">Не разбирам от политика</span> : je n’y connais rien.</p>
 <p><b>Avant de démarrer</b>, regarde le tarif collé sur la vitre et vérifie que le compteur (<span lang="bg">апаратът</span>) tourne. Vouvoie le chauffeur, même s’il te tutoie.</p>`,
 L:[
 ['On monte', `Свобо'ден ли сте?|vous êtes libre ?
До то'зи адре'с, мо'ля|à cette adresse, s’il vous plaît
Пусне'те апара'та, мо'ля|mettez le compteur, s’il vous plaît
Бъ'рзам|je suis pressé(e)
По кой път ще ми'нем?|on passe par où ?
Ко'лко вре'ме е дота'м?|on met combien de temps ?
Мо'же ли да пу'снете климати'ка?|vous pouvez mettre la clim ?
Мо'же ли да отво'ря прозо'реца?|je peux ouvrir la fenêtre ?
Прие'мате ли ка'рти?|vous prenez la carte ?
Присти'гнахме|on est arrivés`, [
 ['s','Le taxi démarre et le compteur reste éteint. Tu dis :',"Пусне'те апара'та, мо'ля.|Пусне'те му'зиката, мо'ля.|Задръ'жте ре'стото.",'пуснете = mettez en marche. Ici, апарат, c’est le compteur.'],
 ['c',"До то'зи _, мо'ля.","адре'с|у'лица|га'ра",'À cette adresse, s’il vous plaît.','този + masculin : този адрес. Montre l’adresse sur ton téléphone.'],
 ['s','Le chauffeur demande « Бързате ли? ». Il veut savoir si :','tu es pressé(e)|tu paies par carte|tu as chaud','бързам = je suis pressé(e).']]],
 ['Il engage la conversation', `Откога' сте тук?|vous êtes là depuis quand ?
От една' се'дмица|depuis une semaine
И'мате ли родни'ни тук?|vous avez de la famille ici ?
Дя'до ми живе'е в Со'фия|mon grand-père habite à Sofia
Оти'вам при дя'до|je vais chez mon grand-père
Откъде' зна'ете бъ'лгарски?|d’où vous connaissez le bulgare ?
Отда'вна ли ка'рате такси'?|vous êtes taxi depuis longtemps ?
И'ма ли ра'бота днес?|il y a du boulot aujourd’hui ?
Как е живо'тът в Швейца'рия?|comment est la vie en Suisse ?
Там е по-скъ'по|là-bas, c’est plus cher`, [
 ['s','« Имате ли роднини тук? » Il te demande :','si tu as de la famille ici|si tu es né(e) ici|si tu as un logement ici','роднини = la famille au sens large : grand-père, cousins, tout le monde.'],
 ['c',"Дя'до ми живе'е _ Со'фия.","в|от|при",'Mon grand-père habite à Sofia.','в + un lieu, при + une personne.'],
 ['s','Silence dans la voiture. Pour lancer la discussion :',"И'ма ли ра'бота днес?|И'ма ли то'пла вода'?|И'маш ли га'дже?",'Avec cette question, un chauffeur est parti pour dix minutes.']]],
 ['Politique et ronchonnades', `полити'ка|politique
прави'телство|gouvernement
и'збори|élections
кору'пция|corruption
Вси'чки са маскари'!|tous des crapules !
Вси'чко поскъ'пва|tout augmente
Запла'тите са ни'ски|les salaires sont bas
Пак ремо'нт!|encore des travaux !
Какво' ми'слите за и'зборите?|qu’est-ce que vous pensez des élections ?
Не разби'рам от полити'ка|je n’y connais rien en politique
Така' ли?|ah bon ?
Прав сте|vous avez raison (à un homme)|à une femme : права сте
По-ра'но бе'ше по-добре'|avant, c’était mieux`, [
 ['s','Le chauffeur s’énerve : « Всички са маскари! ». Il parle :','des politiciens|de ses clients|de ses enfants','La conclusion de toute discussion politique. маскара = une crapule.'],
 ['s','Il te demande ton avis sur le gouvernement. Pour ne pas te mouiller :',"Не разби'рам от полити'ка.|Вси'чки са маскари'!|Спре'те тук, мо'ля.",'разбирам от… = s’y connaître en…'],
 ['c',"Какво' ми'слите _ и'зборите?","за|от|при",'Qu’est-ce que vous pensez des élections ?','мисля за… = penser quelque chose de…'],
 ['s','Il parle depuis cinq minutes. Pour montrer que tu suis :',"Така' ли?|Дови'ждане.|Къде' си?",'Така ли? relance, Така е approuve. Alterne les deux.']]]
 ],
 D:[{t:'Le chauffeur curieux', who:"Шофьо'р", l:[
 ['n',"До'бър ден! Закъде' сте?",'Bonjour ! Vous allez où ?'],
 ['y','Montre l’adresse : tu vas chez ton grand-père.',"До то'зи адре'с, мо'ля. Оти'вам при дя'до.|До то'зи адре'с, мо'ля. Оти'вам без дя'до.|От то'зи адре'с, мо'ля. Дя'до е такси'.",'À cette adresse, s’il vous plaît. Je vais chez mon grand-père.','до = jusqu’à, при = chez.'],
 ['n',"Ху'баво! Откъде' сте?",'Chouette ! Vous venez d’où ?'],
 ['y','De Suisse, mais ta mère est bulgare.',"От Швейца'рия, но ма'йка ми е бъ'лгарка.|До Швейца'рия, но ма'йка ми е бъ'лгарка.|От Швейца'рия, но ма'йка ми е бъ'лгарин.",'De Suisse, mais ma mère est bulgare.','българка pour une femme, българин pour un homme.'],
 ['n',"Бра'во, гово'рите мно'го добре'! Как е живо'тът там?",'Bravo, vous parlez très bien ! Comment est la vie, là-bas ?'],
 ['y','Plus chère. Et ici, on mange mieux.',"По-скъ'по е. А храна'та тук е по-вку'сна!|По-е'втино е. А храна'та тук е по-вку'сна!|По-скъ'по е. А тук ня'ма храна'!",'C’est plus cher. Et la nourriture est meilleure ici !','по- = plus : по-скъпо, по-вкусна.'],
 ['n',"Разби'ра се! Откога' сте тук?",'Évidemment ! Vous êtes là depuis quand ?'],
 ['y','Depuis une semaine.',"От една' се'дмица.|За една' се'дмица.|След една' се'дмица.",'Depuis une semaine.','от = depuis, за = pour, след = dans.'],
 ['n',"Е'то, присти'гнахме. О'сем е'вро.",'Voilà, on est arrivés. Huit euros.'],
 ['y','Paie, laisse la monnaie et souhaite-lui bon courage.',"Заповя'дайте, задръ'жте ре'стото. Ле'ка ра'бота!|Заповя'дайте, задръ'жте такси'то. Ле'ка ра'бота!|Заповя'дайте, къде' е ре'стото? Добро' у'тро!",'Tenez, gardez la monnaie. Bon courage !','лека работа se dit à quelqu’un qui reste travailler. Effet garanti.']]},
 {t:'Bouchons et politique', who:"Шофьо'р", l:[
 ['n',"Ле'ле, пак задръ'стване!",'Oh là là, encore un bouchon !'],
 ['y','Rassure-le : tu n’es pas pressé(e).',"Споко'йно, не бъ'рзам.|Споко'йно, мно'го бъ'рзам.|Споко'йно, не пу'ша.",'Tranquille, je ne suis pas {pressé/pressée}.','бързам = je suis pressé(e), пуша = je fume.'],
 ['n',"И пак ремо'нт! А вси'чко поскъ'пва!",'Et encore des travaux ! Et tout augmente !'],
 ['y','Approuve.',"Така' е, прав сте.|Така' е, прав съм.|Не, вси'чко е безпла'тно.",'C’est vrai, vous avez raison.','прав сте = vous avez raison. прав съм, ce serait toi.'],
 ['n',"Вси'чки са маскари'! Какво' ми'слите за и'зборите?",'Tous des crapules ! Vous pensez quoi des élections ?'],
 ['y','Esquive : tu n’y connais rien.',"Не разби'рам от полити'ка.|Не разби'рам от раки'я.|Рабо'тя в прави'телството.",'Je n’y connais rien en politique.','La troisième réponse, « je travaille au gouvernement », c’est à tes risques.'],
 ['n',"Ни'кой не разби'ра! По-ра'но бе'ше по-добре'.",'Personne n’y comprend rien ! Avant, c’était mieux.'],
 ['y','Étonne-toi et relance-le.',"Така' ли? Защо'?|Такси' ли? Къде'?|Така' съм. Кой?",'Ah bon ? Pourquoi ?','Deux mots, et il repart.'],
 ['n',"Ами', ня'маше задръ'ствания!",'Ben, il n’y avait pas de bouchons !'],
 ['y','Change de sujet : il y a du boulot aujourd’hui ?',"Разби'рам. И'ма ли ра'бота днес?|Разби'рам. И'ма ли ра'бота вче'ра?|Разби'рам. И'ма ли ба'ня днес?",'Je comprends. Il y a du boulot aujourd’hui ?','днес = aujourd’hui, вчера = hier.'],
 ['n',"И'ма! В задръ'стването апара'тът върви'!",'Il y en a ! Dans les bouchons, le compteur tourne !']]}]}
];

/* Thèmes : u = unités ou leçons du parcours (unité.leçon), x = vocabulaire en plus */
const THEMES = [
{id:'taxi', t:'Dans le taxi', bg:"В такси'то", u:['taxi'], x:`апара'т|compteur (de taxi)
тари'фа|tarif
Мо'же ли ка'сов бон?|je peux avoir un reçu ?
Мо'же ли да намали'те му'зиката?|vous pouvez baisser la musique ?
кръсто'вище|carrefour
ду'пка|trou, nid-de-poule
Вси'чко е в ду'пки|il y a des trous partout
да'нъци|impôts
пе'нсия|retraite
кмет|maire
депута'т|député
Мно'го е горе'що днес|il fait très chaud aujourd’hui
фу'тбол|foot
мач|match
отбо'р|équipe
За кой отбо'р сте?|vous êtes pour quelle équipe ?
Ле'вски и'ли ЦСКА?|Levski ou CSKA ?|les deux grands clubs rivaux de Sofia
Ви'тоша|le Vitocha, la montagne de Sofia`},
{id:'famille', t:'La famille', bg:"Семе'йство", u:['fam','gens.0'], x:`семе'йство|famille
роди'тели|parents
ле'ля|tante
ву'йчо|oncle (frère de la mère)
чи'чо|oncle (frère du père)
вну'ци|petits-enfants
пле'менник|neveu
пле'менница|nièce
бе'бе|bébé
Той е братовче'д на ма'ма|c’est un cousin de maman
Тя е братовче'дка на ма'ма|c’est une cousine de maman
стар прия'тел на дя'до|un vieil ami de grand-père
Как се запозна'хте?|comment vous vous êtes rencontrés ?
Разкажи' ми за Карноба'т|parle-moi de Karnobat
Покажи' ми еди'н фо'кус!|montre-moi un tour de magie !
Оби'чам те, дя'до|je t’aime, grand-père`},
{id:'manger', t:'Manger et boire', bg:"Храна'", u:['cafe'], x:`храна'|nourriture
кеба'пче|kebaptché (viande hachée grillée)
кюфте'|boulette de viande
ори'з|riz
гъ'би|champignons
тарато'р|tarator (soupe froide au yaourt)
лю'теница|lioutenitsa (purée de poivrons)
сладоле'д|glace
десе'рт|dessert
ча'ша|verre
ви'лица|fourchette
нож|couteau
лъжи'ца|cuillère
салфе'тка|serviette (de table)
сла'дко|sucré
соле'но|salé
лю'то|piquant
бакши'ш|pourboire
И'ма ли свобо'дна ма'са?|il y a une table libre ?`},
{id:'bouger', t:'Transports', bg:"Транспо'рт", u:['route'], x:`кола'|voiture
кола' под на'ем|voiture de location
бензи'н|essence
бензиноста'нция|station-service
магистра'ла|autoroute
вине'тка|vignette (obligatoire sur les grandes routes)
па'ркинг|parking
светофа'р|feu tricolore
у'лица|rue
мост|pont
ку'фар|valise
ра'ница|sac à dos`},
{id:'nombres', t:'Nombres et prix', bg:"Числа'", u:['prix'], drill:1, x:`полови'на|moitié, demie
два пъ'ти|deux fois
пъ'рви|premier
вто'ри|deuxième
тре'ти|troisième`},
{id:'shopping', t:'Vêtements et couleurs', bg:"Дре'хи", u:['achats.0'], x:`дре'хи|vêtements
обу'вки|chaussures
я'ке|blouson, veste
пантало'н|pantalon
те'ниска|t-shirt
ро'кля|robe
ри'за|chemise
чора'пи|chaussettes
ча'нта|sac à main
разме'р|taille, pointure
че'рно|noir
бя'ло|blanc
черве'но|rouge
си'ньо|bleu
зеле'но|vert
жъ'лто|jaune
намале'ние|réduction, promo`},
{id:'marche', t:'Courses et marché', bg:"Паза'р", u:['achats.1','achats.2'], x:`паза'р|marché
карто'фи|pommes de terre
мо'ркови|carottes
че'сън|ail
пра'скова|pêche
гро'зде|raisin
чере'ши|cerises
мед|miel
сол|sel
за'хар|sucre
масло'|beurre
о'лио|huile`},
{id:'maison', t:'Logement', bg:"Вкъ'щи", u:['toit'], x:`хлади'лник|frigo
пера'лня|machine à laver
конта'кт|prise électrique
ла'мпа|lampe
стол|chaise
къ'рпа|serviette (de toilette)
сапу'н|savon
тоале'тна харти'я|papier toilette
възгла'вница|oreiller
одея'ло|couverture
хазя'ин|propriétaire
депо'зит|caution
до'говор|contrat
вкъ'щи|à la maison`},
{id:'sante', t:'Corps et santé', bg:"Здра'ве", u:['sos.0','sos.1'], x:`глава'|tête
ръка'|main, bras
крак|jambe, pied
гръб|dos
очи'|yeux
ухо'|oreille
гъ'рло|gorge
сърце'|cœur
ка'шлица|toux
кръв|sang
лине'йка|ambulance
Уха'па ме ку'че|un chien m’a mordu(e)
Оздравя'вай!|bon rétablissement !`},
{id:'urgence', t:'Urgences', bg:"Спе'шно", u:['sos.2'], x:`спе'шно|urgent
Загу'бих си портфе'йла|j’ai perdu mon portefeuille
Откра'днаха ми ча'нтата|on m’a volé mon sac
Къде' е най-бли'зката бо'лница?|où est l’hôpital le plus proche ?
Опа'сно е|c’est dangereux
краде'ц|voleur`},
{id:'rencontre', t:'Rencontres et amour', bg:"Запозна'нства", u:['moi','gens'], x:`хо'ра|gens
мъж|homme, mari
жена'|femme
момче'|garçon
моми'че|fille
га'дже|petit(e) ami(e)
Мо'же ли да се запозна'ем?|on peut faire connaissance ?
И'маш краси'ва усми'вка|tu as un beau sourire
И'маш ли га'дже?|tu as quelqu’un ?
Ли'псваш ми|tu me manques
Оби'чам те|je t’aime
Целу'вам те|je t’embrasse`},
{id:'sortir', t:'Sortir et faire la fête', bg:"Навъ'н", u:['plans.1'], x:`навъ'н|dehors
бар|bar
дискоте'ка|boîte de nuit
конце'рт|concert
О'ще една' би'ра|encore une bière
Ко'лко е вхо'дът?|c’est combien l’entrée ?
До ко'лко рабо'тите?|vous êtes ouverts jusqu’à quelle heure ?
И'скаш ли да танцу'ваме?|tu veux danser ?
хоро'|horo (la ronde traditionnelle)
ча'лга|tchalga (pop-folk des boîtes de nuit)
И'маш ли о'гънче?|tu as du feu ?
Не пу'ша|je ne fume pas
{Пия'н/Пия'на} съм|j’ai trop bu
махмурлу'к|gueule de bois`},
{id:'calendrier', t:'Jours, mois, saisons', bg:"Календа'р", u:['temps.0','temps.1'], x:`януа'ри|janvier
февруа'ри|février
март|mars
апри'л|avril
май|mai
ю'ни|juin
ю'ли|juillet
а'вгуст|août
септе'мври|septembre
окто'мври|octobre
ное'мври|novembre
деке'мври|décembre
про'лет|printemps
ля'то|été
е'сен|automne
зи'ма|hiver
ме'сец|mois
годи'на|année
рожде'н ден|anniversaire`},
{id:'nature', t:'Météo et nature', bg:"Вре'мето", u:[], x:`слъ'нце|soleil
дъжд|pluie
сняг|neige
вя'тър|vent
о'блачно|nuageux
горе'що|très chaud
студе'но|froid
Ще вали' ли у'тре?|il va pleuvoir demain ?
чадъ'р|parapluie
плаж|plage
планина'|montagne
река'|rivière
е'зеро|lac
гора'|forêt
хи'жа|refuge (de montagne)
пъте'ка|sentier
ме'чка|ours
ку'че|chien
ко'тка|chat`},
{id:'bureau', t:'Travail et paperasse', bg:"Докуме'нти", u:[], x:`о'фис|bureau
коле'га|collègue
шеф|chef
запла'та|salaire
сре'ща|réunion, rendez-vous
докуме'нт|document
ли'чна ка'рта|carte d’identité
адре'с|adresse
по'дпис|signature
Къде' да подпи'ша?|où est-ce que je signe ?
община'|mairie
гише'|guichet
формуля'р|formulaire
Попълне'те то'зи формуля'р|remplissez ce formulaire
ба'нкова сме'тка|compte bancaire
Ела'те у'тре|revenez demain`},
{id:'tel', t:'Téléphone et internet', bg:"Телефо'н", u:['plans.2'], x:`телефо'н|téléphone
съобще'ние|message
сни'мка|photo
и'нтернет|internet
паро'ла|mot de passe
приложе'ние|application
сим ка'рта|carte SIM
Къде' мо'га да си заредя' телефо'на?|où est-ce que je peux charger mon téléphone ?
Ще ти пра'тя сни'мка|je t’enverrai une photo`},
{id:'rue', t:'Panneaux et enseignes', bg:"На'дписи", u:['abc.4'], x:`рабо'тно вре'ме|horaires d’ouverture
безпла'тно|gratuit
свобо'дно|libre
зае'то|occupé
почи'вен ден|jour de fermeture
под на'ем|à louer
продава' се|à vendre
музе'й|musée
пека'рна|boulangerie
по'ща|poste`}
];

/* Expressions : bulgare | sens | mot à mot | quand | exemple | traduction de l'exemple | registre */
const EXPR = {
'Tous les jours': `Каже'те|je vous écoute|dites|Ce que lance chaque commerçant quand c’est ton tour. Au singulier familier : кажи.|Каже'те, мо'ля!|Je vous écoute !|partout
Ста'ва|OK, ça marche|ça devient|Pour accepter n’importe quelle proposition. Ста'ва ли? = ça te va ?|– В о'сем? – Ста'ва!|– À huit heures ? – Ça marche !|partout
А'йде|allez|allez|La version parlée de хайде. Pour pousser, conclure, partir, raccrocher.|А'йде, ча'о!|Allez, ciao !|familier
Споко'йно|t’inquiète, tranquille|calmement|La réponse à presque tous les stress.|Споко'йно, и'маме вре'ме.|Tranquille, on a le temps.|partout
Ня'ма пробле'ми|pas de souci|il n’y a pas de problèmes|Au singulier ou au pluriel, les deux s’entendent partout.|– Закъсня'вам! – Ня'ма пробле'ми.|– Je suis en retard ! – Pas de souci.|partout
Какво' да се пра'ви|c’est la vie, que veux-tu|que faire|Le haussement d’épaules national. Souvent suivi d’un soupir.|Пак вали'. Какво' да се пра'ви…|Il pleut encore. Que veux-tu…|partout
Ей сега'|tout de suite, à l’instant|hé maintenant|« Tout de suite » version bulgare : compte cinq minutes.|Ей сега' и'двам!|J’arrive tout de suite !|partout
Така' е|c’est vrai, c’est comme ça|ainsi c’est|Pour approuver en hochant la tête (dans le sens bulgare).|– Живо'тът е скъп. – Така' е.|– La vie est chère. – C’est bien vrai.|partout
Живо'т и здра'ве|si tout va bien|vie et santé|On l’ajoute quand on parle d’un projet, pour ne pas tenter le sort.|Живо'т и здра'ве, дого'дина пак!|Si tout va bien, on remet ça l’an prochain !|partout
Ле'ка ра'бота|bon courage (au travail)|travail léger|En partant, à quelqu’un qui reste travailler : caissière, chauffeur, collègue.|Благодаря', ле'ка ра'бота!|Merci, bon courage !|partout`,
'Réagir': `Ле'ле!|oh là là !|(interjection)|Surprise, admiration, catastrophe : tout passe.|Ле'ле, ко'лко е краси'во!|Oh là là, que c’est beau !|partout
Да бе, да|ouais, c’est ça…|oui, dis, oui|Ironique : tu n’y crois pas une seconde.|– У'тре спи'рам цига'рите. – Да бе, да.|– Demain j’arrête la clope. – Ouais, c’est ça.|familier
Сти'га бе!|sans blague ! arrête !|assez, dis|Selon le ton : incrédulité ou ras-le-bol.|– Ще се же'ня. – Сти'га бе!|– Je me marie. – Sans blague !|familier
Евала'!|respect, chapeau !|(du turc)|Pour saluer un geste classe ou remercier un pote.|Евала', брат!|Respect, frérot !|familier
Мно'го ва'жно|et alors ? la belle affaire|très important|Toujours ironique.|– То'й ти се съ'рди. – Мно'го ва'жно!|– Il te fait la tête. – La belle affaire !|familier
Друг път!|jamais de la vie ! tu parles !|une autre fois|Au sens propre « une autre fois », mais lancé sèchement : hors de question.|– Ще плати'ш ли? – Друг път!|– Tu paies ? – Tu parles !|familier
Ма'ни, ма'ни|laisse tomber, m’en parle pas|enlève, enlève|Quand le sujet t’épuise d’avance.|– Как е ра'ботата? – Ма'ни, ма'ни…|– Et le boulot ? – M’en parle pas…|familier
Пи'сна ми|j’en ai marre|ça a crissé pour moi|Se complète avec от : писна ми от…|Пи'сна ми от дъжд!|J’en ai marre de la pluie !|familier
Вси'чки са маскари'!|tous pourris !|ce sont tous des crapules|La conclusion de toute discussion politique, surtout en taxi.|– Кой ще спече'ли и'зборите? – Вси'чки са маскари'!|– Qui va gagner les élections ? – Tous pourris !|familier
Не ми пу'ка|je m’en fiche|ça ne craque pas pour moi|Franc, pas vulgaire.|Не ми пу'ка какво' ка'зва.|Je me fiche de ce qu’il dit.|familier
Ня'ма как|pas moyen|il n’y a pas comment|Un refus poli mais définitif.|Дове'чера ня'ма как.|Ce soir, pas moyen.|partout`,
'Table et vœux': `Наздра'ве!|santé ! et : à tes souhaits !|à la santé|On trinque en se regardant dans les yeux. Se dit aussi quand quelqu’un éternue.|А'йде, наздра'ве!|Allez, santé !|partout
Да ти е сла'дко|régale-toi|que ce te soit doux|Quand quelqu’un mange, ou qu’il te remercie pour un repas.|– Мно'го е вку'сно! – Да ти е сла'дко!|– C’est très bon ! – Régale-toi !|partout
Със здра'ве|profitez-en bien|avec santé|Dit pour un achat, un cadeau, un vêtement neuf.|Е'то ро'клята. Със здра'ве!|Voici la robe. Profitez-en bien !|partout
Чести'та ба'ня!|(à qui sort de la douche)|joyeux bain|Oui, on te félicite d’avoir pris une douche. On répond merci.|– Чести'та ба'ня! – Мерси'!|– Joyeuse douche ! – Merci !|familier
Чести'то!|félicitations !|heureux|Anniversaire, diplôme, bébé, voiture neuve.|Чести'т рожде'н ден!|Joyeux anniversaire !|partout
Да си жив и здрав|merci, longue vie à toi|que tu sois vivant et en santé|Vœu ou remerciement chaleureux, surtout chez les plus âgés. À une femme : жива и здрава.|Благодаря' ти, да си жив и здрав!|Merci à toi, porte-toi bien !|partout
Гла'дна ме'чка хоро' не игра'е|ventre affamé ne travaille pas|un ours affamé ne danse pas le horo|Le dicton pour réclamer qu’on mange avant de faire quoi que ce soit.|Пъ'рво да яде'м, гла'дна ме'чка хоро' не игра'е.|On mange d’abord, ventre affamé ne danse pas.|partout`,
'Entre potes': `Кво ста'ва?|quoi de neuf ?|qu’est-ce qui se passe|какво става en version rapide. Écrit « kvo stava » dans les messages.|Кво ста'ва, бе?|Quoi de neuf, mec ?|familier
Я'ко!|cool ! stylé !|solide|Le mot des moins de 40 ans pour tout ce qui est bien.|Мно'го я'ко мя'сто!|Trop cool, cet endroit !|familier
го'тино|chouette, cool|mot familier, sans équivalent exact|Des choses et des gens : готин човек, quelqu’un de cool.|То'й е мно'го го'тин.|Il est vraiment cool.|familier
Кефи' ме|ça me botte|ça me fait du kif|De кеф, le plaisir, même origine que « kif ».|Кефи' ме та'зи пе'сен!|J’adore cette chanson !|familier
Бъзи'кам се|je te charrie, je rigole|je me taquine|Après une blague mal passée.|Споко'йно, бъзи'кам се!|Relax, je rigole !|familier
айля'к|zéro stress, à la cool|oisif|L’art de vivre de Plovdiv : ne pas se presser, jamais.|В Пло'вдив е пъ'лен айля'к.|À Plovdiv, c’est zéro stress.|familier
Аз че'рпя|c’est ma tournée|je régale|Pour son anniversaire ou une bonne nouvelle, c’est toi qui offres.|Дне'с аз че'рпя!|Aujourd’hui c’est ma tournée !|partout
Пи'й една' студе'на вода'|fais une croix dessus|bois un verre d’eau froide|Quand c’est perdu et qu’il n’y a plus rien à faire.|Загу'би ли пари'те? Пий една' студе'на вода'.|Tu as perdu l’argent ? Tu peux lui dire adieu.|familier`,
'Images qu’on entend vraiment': `От муха'та слон|en faire toute une histoire|de la mouche un éléphant|Avec правя : faire d’une mouche un éléphant.|Не прави' от муха'та слон!|N’en fais pas toute une histoire !|partout
Ни ри'ба, ни рак|ni chair ni poisson|ni poisson ni écrevisse|Pour un film moyen, une réponse floue.|Фи'лмът е ни ри'ба, ни рак.|Le film n’est ni chair ni poisson.|partout
Вали' като' из ведро'|il pleut des cordes|il pleut comme d’un seau|La variante normale de « il pleut ».|Вземи' чадъ'р, вали' като' из ведро'.|Prends un parapluie, il pleut des cordes.|partout
Вся'ко чу'до за три дни|ça passera vite de mode|tout miracle dure trois jours|Pour relativiser un scandale ou un engouement.|Споко'йно, вся'ко чу'до за три дни.|Relax, dans trois jours on n’en parle plus.|partout
Гле'дай си ра'ботата|occupe-toi de tes affaires|regarde ton travail|Sec. À éviter avec un inconnu.|Не те интересу'ва, гле'дай си ра'ботата.|Ça ne te regarde pas, occupe-toi de tes affaires.|sec
Сти'скам па'лци|je croise les doigts|je serre les pouces|Avant un examen, un entretien, un match.|У'тре и'маш и'зпит? Сти'скам па'лци!|Tu as un examen demain ? Je croise les doigts !|partout`
};
