// Words, questions and jokes. Edit freely: one item per line, parts split by |
const W=`STAR|Pointy, sparkly, and always slightly crooked on top
GIFT|Shake it. Pretend you didn't.
SNOW|San Diego has heard rumors of it
TREE|A plant that gets to wear jewelry
BELL|It has a tongue but never talks
SLED|Gravity's favorite toy
YULE|A very old-fashioned log
NOEL|Christmas, but en français
COAL|A gift for the not-so-good
PINE|Smells like December
WISH|Make one, tell no one
COZY|Three blankets and no plans
HUGS|Free, fits everyone, no gift receipt
TOYS|Batteries never included
BOWS|Sticky ones end up on the cat
ELVES|Tiny staff, enormous overtime
SANTA|Breaks in, leaves things, gets thanked
MERRY|How you feel after the second cookie
JOLLY|Laughs like a bowl of jelly
HOLLY|Pretty, green, and will poke you
CAROL|A song, or possibly your neighbor
COCOA|A warm mug wearing a marshmallow hat
ANGEL|Make one by lying down in the snow
SCARF|A hug for your neck
CANDY|The cane you can eat
CHEER|Best spread by singing loudly
FEAST|The reason for stretchy pants
PEACE|What follows once the kids are asleep
CIDER|Apples, but toasty
FUDGE|One small square. Then eleven more.
SOCKS|A joke gift at 8, a dream gift at 40
GRAVY|It fixes dry turkey
COMET|A reindeer, or a space snowball
CUPID|A reindeer with a second job in February
VIXEN|The foxiest reindeer
ROAST|In the oven, or at the dinner table
PECAN|A nut with a famous pie
MAPLE|A tree that pours on pancakes
TOAST|Raise a glass, or butter it
COOKIE|I'm taking this one personally
TINSEL|You'll still be finding it in July
SLEIGH|No wheels, great mileage
WREATH|A door's necklace
CANDLE|It gets shorter as it gets older
EGGNOG|Drinkable custard, strong opinions
MITTEN|One is always missing
WINTER|Sweater season
TURKEY|The guest who gets stuffed first
RIBBON|Curls when you run scissors along it
FAMILY|You can't return them, even with a receipt
ICICLE|A frozen drip with a pointy attitude
LIGHTS|Untangling them is a yearly tradition
NUTMEG|A dusting on top of the nog
GINGER|My last name is Bread
UNWRAP|Neatly along the tape, or like a raccoon
SKATES|Shoes for falling down gracefully
JINGLE|What bells do all the way
FLURRY|A light sprinkle of snow
MANTEL|Where stockings hang out
KETTLE|It whistles while it works
SWEATER|The uglier, the better
SNOWMAN|Carrot nose, terrible in the heat
CHIMNEY|An unusual front door
GARLAND|A scarf for your staircase
PRESENT|Under the tree, or right now
PENGUIN|Always dressed for the party
BLANKET|Someone is hogging it
WRAPPER|What's left of the chocolate
ANTLERS|Headgear for a sleigh team
VILLAGE|Tiny houses along the shelf
TRUFFLE|Chocolate, or something a pig finds
SCROOGE|Bah! He got better, though`.split('\n').map(l=>l.split('|'));
const W2=`WINE|Grape juice that went to college
PORT|Where ships and after-dinner stories begin
CORK|The only thing between you and a good evening
GROG|What pirates call hot rum
EXES|Not getting a card this year
NAPS|The warm-up act for second dinner
VODKA|It looks like water and lies like a politician
TIPSY|One glass past charming
FLIRT|Batting your lashes at the bartender
DRAMA|Served hot, right after the pie
COSMO|Pink, strong, and wears heels
TODDY|A hot one for your sore throat, allegedly
OLIVE|A martini's plus-one
SATIN|Sheets you slide right out of
PARTY|What the neighbors heard
INLAWS|You married one, you got the set
BRANDY|She's in the fruitcake, and she's strong
COGNAC|Brandy with a French passport
MERLOT|Red, smooth, and stains the good rug
BUBBLY|Pops off at midnight
SPIKED|What somebody did to the punch
SMOOCH|The mistletoe's entire business model
KISSES|X marks these
GOSSIP|The real reason we host brunch
REGIFT|That candle has seen four homes
BRUNCH|Drinking before noon, but with eggs
MIMOSA|Orange juice with ambition
GIRDLE|Grandma's shapewear
CRANKY|Me, before coffee and after relatives
SNARKY|Fluent in side-eye
SECRET|Safe with me, until the second glass
VELVET|Soft, plush, and a little bit lounge singer
GARTER|Holds up a stocking, but not on the mantel
SHERRY|Auntie's 'just a splash'
WHISKEY|Aged longer than most relationships
BOURBON|Kentucky's holiday spirit
MARTINI|Shaken, stirred, or spilled
SANGRIA|Fruit salad with consequences
NAUGHTY|The more interesting list
TOASTED|Golden brown, or on your third glass
RECEIPT|Love is including this
BLOATED|The official feeling of December 26
ANTACID|The true dessert course
SCANDAL|Auntie brought a new boyfriend
KARAOKE|Confidence minus talent, plus wine
SNORING|Uncle's after-dinner performance
WRINKLE|A laugh that decided to stay
THERAPY|Cheaper if we all go together`.split('\n').map(l=>l.split('|'));
const HW=`MENORAH|Nine flames and somebody's sleeve too close|The candleholder lit at Hanukkah
DREIDEL|Spin class for children|A four-sided spinning top
LATKE|Worth the smoke alarm|A fried potato pancake
LATKES|Applesauce or sour cream? Choose your side|Crispy potato pancakes
GELT|Money that melts in your pocket|Chocolate coins in gold foil
SHAMASH|The candle that does all the work|The helper candle that lights the others
MIRACLE|One little jug, eight long nights|A wondrous event
CANDLES|Forty-four to a box, if none are broken|They go in the menorah
EIGHT|One crazy night, plus seven more|The number of nights of Hanukkah
KUGEL|Noodles that can't decide if they're dessert|A baked noodle or potato casserole
BRISKET|Low, slow, and better than your cousin's|A slow-braised cut of beef
CHALLAH|Carbs with a braid|Braided bread for Shabbat
TEMPLE|Rededicated, and then the party started|A house of worship
TORAH|The longest scroll before smartphones|The Five Books of Moses
SHALOM|Hello, goodbye, and calm down already|Hebrew for peace
MITZVAH|A good deed, or half of a big party at 13|A commandment, or a good deed
MAZEL|It goes right before tov|Yiddish for luck
BABKA|Chocolate or cinnamon? Yes.|A twisted, sweet braided loaf
BLINTZ|A crepe with a cheesy secret|A thin rolled pancake with filling
KOSHER|Totally legit, food included|Following Jewish dietary law
SHABBAT|Weekly permission to do nothing|The day of rest, from Friday night
RABBI|Answers a question with a better question|A Jewish spiritual leader
MENSCH|What every mother wants you to marry|A truly good, decent person
BUBBE|She thinks you look thin|Yiddish for grandma
ZAYDE|Falls asleep before dessert|Yiddish for grandpa
NOSH|Eating, but it doesn't count|To snack
SCHMEAR|A bagel's better half|A spread of cream cheese
SCHLEP|Carrying it all in one trip|To haul something a long way
KVETCH|An art form in some families|To complain
KLUTZ|Dropped the latkes|A clumsy person
KVELL|What parents do at every tiny achievement|To burst with pride
BAGEL|The hole is not the point|A boiled, then baked, ring of bread
KNISH|A pillow you can eat|A baked dumpling, often filled with potato
MAVEN|She knows a guy, and the guy knows her|An expert
SHTICK|Uncle's same three jokes|A comic routine
HORA|A circle dance with chair-related danger|A dance done at Jewish weddings
GIMEL|The letter that wins you the whole pot|A lucky side of the dreidel
KISLEV|Hanukkah's home on the Hebrew calendar|The month when Hanukkah begins
JELLY|The surprise inside a doughnut|The filling in sufganiyot
DONUTS|Fried, filled, and gone by morning|Sufganiyot, in English
FRYING|Why your hair still smells like potatoes|Cooking in hot oil
LIGHTS|We add one more every night|Hanukkah is the Festival of these
BLESS|You also say this after a sneeze|To say a holy prayer over
FAMILY|Three people, five opinions|The ones around your table`.split('\n').map(l=>l.split('|'));
const QUIZ=`E|How many hearts does an octopus have?|Three|One|Two|Eight|Eight arms and three hearts. Built for hugging.
E|Which fruit has its seeds on the outside?|Strawberry|Kiwi|Fig|Blueberry|A fruit with nothing to hide.
E|What do sea otters often do while they sleep?|Hold paws|Sing|Swim in circles|Bury themselves|So they don't drift apart. We're not crying.
E|What is the largest ocean?|Pacific|Atlantic|Indian|Arctic|It touches San Diego, so naturally it's the best.
E|How many bones does an adult human have?|206|180|312|250|Babies start with more, and some fuse together.
E|What is the main ingredient in guacamole?|Avocado|Lime|Tomatillo|Cucumber|And yes, it costs extra.
E|Which planet is the hottest?|Venus|Mercury|Mars|Jupiter|Mercury is closer to the sun, but Venus holds a grudge.
E|How many strings does a standard violin have?|Four|Six|Five|Eight|Four strings, endless practice.
E|What country gave the United States the Statue of Liberty?|France|England|Italy|Spain|The world's best housewarming gift.
E|What is a group of flamingos called?|A flamboyance|A parade|A blush|A gossip|Accurate and fabulous.
E|Which is the only food that basically never spoils?|Honey|Rice cakes|Olive oil|Peanut butter|Kept sealed, honey lasts practically forever.
E|How many keys are on a standard piano?|88|76|92|64|And somebody will still only play Chopsticks.
E|What is the capital of Australia?|Canberra|Sydney|Melbourne|Perth|Sydney would like a word.
E|What do you call a baby kangaroo?|Joey|Kit|Cub|Pup|Comes with free transportation.
E|Which nut is used to make marzipan?|Almond|Cashew|Pecan|Walnut|Fancy almond clay.
E|How many days are in a leap year?|366|365|364|367|One extra day to finish the laundry.
E|What is the hardest natural substance?|Diamond|Steel|Quartz|Day-old bagel|The bagel came close.
E|Which bird can fly backward?|Hummingbird|Swallow|Parrot|Owl|Handy when you forget your keys.
E|What color do you get by mixing blue and yellow?|Green|Purple|Orange|Brown|You passed kindergarten. Again.
E|Which U.S. state is the largest?|Alaska|Texas|California|Montana|Please break it gently to Texas.
E|What spice comes from a crocus flower?|Saffron|Turmeric|Paprika|Cumin|One of the priciest spices on earth.
E|How many players from one baseball team are on the field?|Nine|Eight|Ten|Eleven|Plus one in the dugout complaining.
H|How many candles are burning on the last night, counting the shamash?|Nine|Eight|Seven|Twelve|Eight nights, plus one hardworking helper.
H|What does the word Hanukkah mean?|Dedication|Miracle|Candle|Victory|It honors the rededication of the Temple.
H|You spin a gimel. What happens?|You take the whole pot|You put one in|You get nothing|You take half|Scoop up that gelt!
H|You spin a shin. What happens?|You put one in|You take half|You take it all|Nothing at all|Pay up, sweetheart.
H|What are sufganiyot?|Jelly doughnuts|Potato pancakes|Chocolate coins|Braided breads|Fried in oil, which makes them a tradition.
H|Why do we eat fried foods at Hanukkah?|To remember the oil|To stay warm|To use up potatoes|To please Bubbe|The oil that lasted eight nights. Bubbe is a bonus.
H|What does shamash mean?|Helper|Flame|Ninth|King|It lights all the others. Classic mom behavior.
H|How many candles does it take for all eight nights, shamash included?|44|36|72|64|That's why the box has 44.
H|Which Hebrew month does Hanukkah begin in?|Kislev|Tishrei|Nisan|Adar|The 25th of Kislev, to be exact.
H|The letters on a dreidel stand for "A great miracle..." what?|Happened there|Is coming|Was fried|Lights the way|In Israel, the dreidel says it happened here.
H|What is gelt, in Yiddish?|Money|Chocolate|Gold|Gift|The chocolate version is easier to swallow.
H|Which candle gets lit first each night, after the shamash?|The newest one|The oldest one|The middle one|Whichever's closest|Load them right to left, light them left to right.
H|What holds a classic latke together?|Egg|Honey|Cream cheese|Pure guilt|Though guilt is in there somewhere.
H|What is Hanukkah also called?|Festival of Lights|Festival of Trees|Feast of Booths|Day of Rest|The Feast of Booths is Sukkot.
C|Who wrote the song White Christmas?|Irving Berlin|Cole Porter|Bing Crosby|George Gershwin|A Jewish songwriter wrote the ultimate Christmas hit.
C|How many drummers are drumming on the twelfth day?|Twelve|Ten|Nine|Eleven|And not one of them checked with the neighbors.
C|Without Rudolph, how many reindeer pull Santa's sleigh?|Eight|Six|Nine|Twelve|Eight nights, eight reindeer. Coincidence? Yes.
C|Which country gives London its famous Trafalgar Square tree each year?|Norway|Canada|Finland|Germany|A thank-you for help in the Second World War.
C|Poinsettias originally come from where?|Mexico|Poland|Hawaii|Italy|Basically our neighbors in San Diego!
C|Silent Night was first written in which language?|German|English|Latin|French|It was first sung in Austria in 1818.
C|What is Boxing Day's date?|December 26|December 24|December 31|January 6|Also known as leftovers day.
C|Which spice gives eggnog its classic dusting?|Nutmeg|Paprika|Clove|Cumin|Please do not try the cumin.
C|In the carol, what comes with a partridge?|A pear tree|A plum tree|Two turtles|A gold ring|A lot of birds in that song, frankly.
C|What did Scrooge famously say?|Humbug|Hogwash|Fiddlesticks|Oy vey|Oy vey would have been a better book.
B|What's a proper reply to "Did you eat?"|No, so I get fed again|Yes, thank you|I'm on a diet|What's eating?|Food is a love language. Take the plate.
B|What's the worst place to hide a gift?|The oven|The closet|Under the bed|The garage|Ask any melted candle.`.split('\n').map(l=>l.split('|'));
const KNOW=`0|{n} smells smoke in the kitchen. First move?|Yell for help|Fan it with a towel|Say it's supposed to be crispy|Order takeout
0|What does {n} do with leftovers?|Eats them at midnight|Forces them on guests|Forgets them for a month|Makes a whole new meal
0|{n} gets a gift they don't like. What face do we see?|The big fake smile|The honest eyebrow|"Oh! It's... something!"|Total poker face
0|What would {n} grab first at the buffet?|Something fried|Something sweet|The bread|A drink
0|On a road trip, {n} is the...|Snack boss|Backseat driver|DJ|One who's asleep
0|How does {n} open presents?|Rips right in|Saves the paper|Shakes it first|Reads the card out loud
0|What's {n}'s job at family dinner?|Cooking|Talking|Cleaning up|Supervising
0|What does {n} do when the family gets loud?|Gets louder|Hides in the kitchen|Changes the subject|Enjoys the show
0|Which superpower would {n} pick?|Reading minds|Flying|Being invisible|Never having to do dishes
0|What would make {n} cry at the movies?|A dog|A wedding|A goodbye|Nothing, ever
0|How early does {n} arrive at the airport?|Three hours|Two hours|Exactly on time|Running to the gate
0|{n} finds an old family photo. What do they say first?|"Look at my hair!"|"I remember that day."|"Who is that?"|"Who took this?"
0|Best way to spoil {n}?|Breakfast in bed|A long phone call|A surprise outing|A clean house
0|What is {n} most likely to lose?|Keys|Phone|Glasses|Patience
0|What kind of family texter is {n}?|Instant reply|Three days later|Pictures only|Calls instead
0|{n} has a totally free day. What happens?|Nap|Project|Adventure|Phone marathon
1|Who does {n} blame when something breaks?|The dog|The kids|The manufacturer|Bravely, themselves
1|How does {n} give advice?|Gently|Whether you asked or not|With a long story|"Do what you want" (you'd better not)
1|{n} hears juicy family gossip. What now?|Tells one person|Tells everyone|Takes it to the grave|Already knew
1|What's {n}'s argument style?|Silent treatment|Full courtroom drama|Apologizes first|Brings up 1998
1|What does {n} secretly think of their own cooking?|Restaurant quality|Good enough|A cry for help|Better than yours
1|How does {n} leave a party?|A 45-minute goodbye|Slips out quietly|Last one standing|Leaves with a plate
2|What gets {n} on the dance floor?|One good song|One good drink|One good-looking stranger|A legal order
2|{n}'s signature move at a wedding bar?|Champagne|Something strong|Befriending the bartender|Holding everyone's purse
2|How would {n} flirt?|Jokes|Eye contact|Food|Badly, but with confidence
2|What was {n} like at 21?|Trouble|An angel|Trouble dressed as an angel|Asleep by ten`.split('\n').map(l=>l.split('|'));
const C2=Object.fromEntries(`STAR|It shines in the night sky
GIFT|Something wrapped with a tag on it
SNOW|Cold white flakes
TREE|You hang ornaments on it
BELL|It rings
SLED|You ride it down a snowy hill
YULE|An old word for the Christmas season
NOEL|Also a man's name, and "the first" one is a carol
COAL|A black lump that burns
PINE|An evergreen with needles
WISH|A hope you make on a star
COZY|Warm, snug and comfortable
HUGS|What arms are for
TOYS|What children unwrap and play with
BOWS|Loops of ribbon on packages
ELVES|Pointy-eared workshop helpers
SANTA|He wears a red suit
MERRY|The word before Christmas
JOLLY|Cheerful, like Old Saint Nick
HOLLY|A plant with red berries
CAROL|A holiday song
COCOA|Hot chocolate
ANGEL|It has wings and a halo
SCARF|Knitted and wrapped around you
CANDY|Sugary treats
CHEER|Happiness, or a shout of support
FEAST|A very big meal
PEACE|The opposite of war
CIDER|A drink pressed from fruit
FUDGE|A rich, soft chocolate square
SOCKS|They come in pairs, for feet
GRAVY|Sauce for mashed potatoes
COMET|It streaks through space with a tail
CUPID|He shoots arrows of love
VIXEN|A female fox
ROAST|To cook meat in the oven
PECAN|A Southern pie nut
MAPLE|The leaf on Canada's flag
TOAST|Browned bread
COOKIE|A baked treat left out with milk
TINSEL|Shiny silver strands on a tree
SLEIGH|Reindeer pull it
WREATH|A ring of greenery
CANDLE|Wax with a wick
EGGNOG|A creamy holiday drink
MITTEN|Like a glove, minus the fingers
WINTER|The coldest season
TURKEY|A big roasted bird
RIBBON|A long strip that ties a package
FAMILY|Parents, siblings, cousins
ICICLE|It hangs from a frozen roof
LIGHTS|They twinkle on the house
NUTMEG|A warm brown spice
GINGER|A spicy root
UNWRAP|To open a gift
SKATES|Blades for the ice rink
JINGLE|A light metallic ringing
FLURRY|A brief, light snowfall
MANTEL|The shelf over a fireplace
KETTLE|You boil water for tea in it
SWEATER|A knitted pullover
SNOWMAN|Built from three big frozen balls
CHIMNEY|Smoke goes up it
GARLAND|A long string of decorative greenery
PRESENT|Another word for gift
PENGUIN|A black and white bird that can't fly
BLANKET|It keeps you warm on the couch
WRAPPER|The paper around a candy
ANTLERS|They grow on a deer's head
VILLAGE|Smaller than a town
TRUFFLE|A round, rich chocolate
SCROOGE|A Dickens miser visited by ghosts
WINE|It comes in red, white and rosé
PORT|A sweet fortified wine, or a harbor
CORK|A bottle stopper
GROG|Rum mixed with water
EXES|People you used to date
NAPS|Short daytime sleeps
VODKA|A clear spirit linked with Russia
TIPSY|Slightly drunk
FLIRT|To tease romantically
DRAMA|Theater, or a family argument
COSMO|Short for a pink cranberry cocktail
TODDY|Hot whiskey with honey and lemon
OLIVE|A small green fruit with a pit
SATIN|A smooth, glossy fabric
PARTY|A festive get-together
INLAWS|Your spouse's relatives
BRANDY|A spirit distilled from wine
COGNAC|A fine French spirit
MERLOT|A red wine grape
BUBBLY|A nickname for champagne
SPIKED|Having had alcohol slipped in
SMOOCH|A big kiss
KISSES|Pecks on the lips or cheek
GOSSIP|Chatter about other people
REGIFT|To pass along a present you were given
BRUNCH|Breakfast meets the midday meal
MIMOSA|Champagne with orange juice
GIRDLE|An old-school tummy-tucking undergarment
CRANKY|Grumpy and irritable
SNARKY|Sarcastic and a bit snide
SECRET|Something you promise not to tell
VELVET|A plush, soft fabric
GARTER|A bride may toss this leg band
SHERRY|A fortified wine from Spain
WHISKEY|A spirit made from grain, spelled the Irish way
BOURBON|An American corn-based spirit
MARTINI|Gin and vermouth
SANGRIA|A Spanish wine punch
NAUGHTY|The opposite of nice
TOASTED|Browned by heat
RECEIPT|Proof of purchase
BLOATED|Swollen after overeating
ANTACID|It soothes heartburn
SCANDAL|A shocking public disgrace
KARAOKE|Singing along to lyrics on a screen
SNORING|A loud noise some sleepers make
WRINKLE|A crease in skin or fabric
THERAPY|Talking things through with a professional`.split('\n').map(l=>l.split('|')));
const MID='COOKIE COCOA SOCKS GRAVY FUDGE TINSEL TURKEY EGGNOG FAMILY SCROOGE SWEATER WRAPPER BLANKET SANTA ELVES UNWRAP TOAST CHIMNEY WINE CORK NAPS TIPSY DRAMA OLIVE PARTY INLAWS BUBBLY SPIKED SMOOCH KISSES GOSSIP REGIFT BRUNCH MIMOSA GIRDLE CRANKY SNARKY SECRET SHERRY TOASTED RECEIPT BLOATED ANTACID KARAOKE SNORING WRINKLE'.split(' ');
const CATS={"Something to eat": "COOKIE CANDY FUDGE GRAVY ROAST PECAN TOAST TURKEY TRUFFLE FEAST OLIVE LATKE LATKES KUGEL BRISKET CHALLAH BABKA BLINTZ SCHMEAR BAGEL KNISH JELLY DONUTS NUTMEG GINGER MAPLE BRUNCH", "Something to drink": "COCOA CIDER EGGNOG WINE PORT GROG VODKA COSMO TODDY BRANDY COGNAC MERLOT BUBBLY MIMOSA SHERRY WHISKEY BOURBON MARTINI SANGRIA", "Around the house": "STAR TREE BELL BOWS HOLLY TINSEL WREATH CANDLE RIBBON LIGHTS MANTEL KETTLE GARLAND CHIMNEY BLANKET CORK MENORAH SHAMASH CANDLES WRAPPER RECEIPT ANTACID", "Who is it?": "ELVES SANTA ANGEL CUPID COMET VIXEN SCROOGE SNOWMAN INLAWS EXES FAMILY RABBI MENSCH BUBBE ZAYDE MAVEN KLUTZ", "Winter and nature": "SNOW PINE ICICLE WINTER FLURRY PENGUIN ANTLERS COAL", "Something to wear": "SCARF SOCKS MITTEN SKATES SWEATER SATIN VELVET GIRDLE GARTER", "Gifts, toys and rides": "GIFT TOYS PRESENT DREIDEL GELT SLED SLEIGH", "Moods and descriptions": "COZY MERRY JOLLY CHEER PEACE TIPSY CRANKY SNARKY NAUGHTY BLOATED TOASTED SPIKED KOSHER", "Things people do": "HUGS NAPS WISH FLIRT SMOOCH KISSES GOSSIP REGIFT UNWRAP SNORING KARAOKE NOSH SCHLEP KVETCH KVELL HORA FRYING BLESS THERAPY SHTICK", "Songs, sounds and greetings": "NOEL CAROL JINGLE SHALOM MAZEL", "Faith and tradition": "YULE MIRACLE TORAH MITZVAH SHABBAT GIMEL KISLEV EIGHT", "Family drama and fun": "DRAMA SECRET SCANDAL PARTY WRINKLE", "A place": "VILLAGE TEMPLE"};
const TALK=["What's the funniest thing that ever went wrong at a family holiday?", "Which family recipe should never be lost?", "What's something you did as a kid that you never confessed?", "Who in the family told the best stories? Tell one.", "What did your grandparents' house smell like?", "What's a family saying that makes no sense to anyone else?", "What was the best gift you ever got, and who gave it?", "When did we laugh the hardest together?", "Which trait did you get from your mother?", "What's a tradition we should start next year?", "What's the most trouble you ever got into at school?", "Which relative would you want on a desert island?", "What's a small moment with me you still think about?", "What song takes you straight back to childhood?", "What did you want to be when you were ten?", "What would you tell your 25-year-old self?"];
const DARE=['Sing one line of a carol as a very serious opera star.','Talk like a sleepy reindeer until the next word.','Give a ten-second acceptance speech for Worst Baker.','Do your best impression of a melting snowman.','Compliment the other baker as if you were Santa.','Waddle like a penguin to the nearest snack.','Tell a holiday story in exactly five words.','Do a runway walk in an imaginary ugly sweater.','Say "gingerbread" five times fast.','Hum a carol until the other baker names it.','Laugh like Santa, but tiny.','Refill the other baker\'s drink with a bow.'];
const DARE1=['Do your best impression of a relative opening a gift they hate.','Gossip about a snowman like he is your neighbor.','Confess your most ridiculous online purchase.','Perform a dramatic movie death from eating too much pie.','Do a ten-second infomercial for the ugliest thing in the room.','Give the other baker a wildly over-the-top compliment.','Act out a nap so convincingly it earns applause.','Name the holiday dish you secretly can\'t stand.','Sing a carol as a tired lounge singer.','Show off your best dance move from high school.','Complain about your day as a soap opera star.','Do your fanciest wine tasting, with whatever you\'re drinking.'];
const DARE2=['Describe your worst date in exactly five words.','Order a drink in your most seductive voice.','Confess a gift you secretly regifted.','Do your best impression of a relative after two glasses of wine.','Give a dramatic soap opera slap to the air.','Read your last text message like a steamy romance novel.','Name your celebrity crush. No take-backs.','Strut to the kitchen like you own the nightclub.','Reveal the worst gift you ever pretended to love.','Give a toast to someone you can\'t stand. No names.','Do your best lounge singer version of a carol.','Share the outfit you most regret wearing in public.'];
const ALSO='MENORA MINORAH HANUKAH HANUKKA CHANUKA HANUKA SHAMMAS SHAMASH SHAMOSH DREIDLE DREYDEL DRAYDEL LATKA LATKAS HALLAH CHALLA CHALLOT HEBREW YIDDISH JEWISH JUDAH JUDAISM ISRAEL MOSES TANAKH TALMUD SIDDUR KIPPAH KIPPOT KIPPA YARMULK BUBBIE BUBBY BUBBA BUBBES BUBBEH ZAIDE ZAIDY ZEIDE ZAYDIE ZEYDE SABA SAVTA IMMA ABBA PUNIM TUSHIE TUSHY SHUL SHABBOS SHABBES HAVDALA KIDDUSH HALLEL MAOZ TZUR PURIM PESACH SUKKOT SUKKAH SIMCHA TSURIS TZURIS NACHES NACHAS PLOTZ SHANDA SCHMALZ RUGELAH KREPLACH GEFILTE LCHAIM LCHAYIM CHAIM CHAVER TODAH BORSCHT BORSHT SHMEAR SHMALTZ SHLEP MISHEGA BALABUS FARKLEM TCHOTCH OYVEY'.split(' ');
const Q={start:['Aprons on! What\'s our first guess?','Oven\'s hot. Dazzle me.','No pressure. But I am made of cookie.'],none:['Oh, that\'s charcoal. Beautiful charcoal.','Somebody open a window!','The smoke alarm sends its regards.'],some:['Ooh, something smells good!','Warmer! And not just the oven.','We\'ve got frosting, people.'],most:['So close I can taste it. Awkward, for a cookie.','Don\'t move. Nobody breathe.','My buttons are tingling!'],last:['Last tray! I\'m sweating icing.','One guess left. Hold my hand. Gently, I crumble.'],win:['Golden perfection!','Chef\'s kiss!','Somebody frame that!'],lose:['Well, the raccoons will love it.','We shall never speak of this batch.','Crispy. Very, very crispy.']};
const Q1={start:['Mug\'s full, oven\'s hot. Go on, impress me.','Let\'s bake something worth gossiping about.','First guess! I promise to judge only a little.'],none:['Oh honey. No.','That one goes straight to the in-laws.','Bold choice. Wrong, but bold.'],some:['Well, look at you!','Now we\'re cooking, sugar.','Getting toasty in here!'],most:['So close! I\'m clutching my buttons.','One more nudge, you clever thing.','Don\'t get cocky. But wow.'],last:['Last tray. Deep breath, big sip.','One guess left. No pressure, everyone\'s watching.'],win:['Look at that brain!','Smug is a good color on you.','Pop something fizzy!'],lose:['Let\'s tell people the oven did it.','We\'ll regift that one.','Scrape it off and add frosting.']};
const Q2={start:['Pour something nice. First guess?','Lights low, oven hot. Impress me.','I\'m half butter and fully available. Guess!'],none:['Burnt. Like my last relationship.','Darling, no. And I say that with love.','That guess needs a drink. So do I.'],some:['Ooh, now you\'re flirting with it.','Keep talking, gorgeous.','Getting warmer. Is it me, or the brandy?'],most:['So close I need to loosen my bow tie.','Don\'t you dare stop now.','One little nibble away. Behave.'],last:['Last tray. I need a stiff drink.','Final guess. Make it good, make it scandalous.'],win:['Well, hello, gorgeous!','Brains AND beauty? Unfair.','Pop the bubbly!'],lose:['We blame the wine.','I\'ve seen better decisions at 2 a.m.','What happens in the oven stays in the oven.']};
const DAREH=["Say 'oy vey' five ways: angry, romantic, scared, bored, thrilled.", "Spin like a dreidel, then say which letter you landed on.", "Kvetch about nothing for ten full seconds.", "Give a blessing over the nearest snack, very dramatically.", "Impersonate a bubbe who thinks you're too thin.", "Sell the other baker a latke like it's a sports car.", "Do ten seconds of the hora. Chair not included.", "Act out one little jug of oil trying to last eight nights."],QH={"start": ["Candles lit? Then let's spin!", "First guess. Make Bubbe proud."], "none": ["Oy vey.", "Oy. Even the shamash looked away."], "some": ["Now we're frying!", "A little light! Keep going, bubbeleh."], "most": ["So close I could plotz!"], "last": ["One guess left. We need a miracle here."], "win": ["Mazel tov!", "Gimel! Take the whole pot!"], "lose": ["Eat something. You'll feel better.", "A shanda. We'll say no more."]};
// Everyday words: word | funny clue | plain clue | category
const EW=`PIZZA|Even cold, it's still in love with you|Cheesy pie by the slice|Something to eat
TACOS|Tuesday's whole personality|Folded tortillas with filling|Something to eat
BACON|The smell that ends all diets|Crispy breakfast strips|Something to eat
WAFFLE|A pancake with abs|Breakfast with little syrup squares|Something to eat
PICKLE|A cucumber with a past|A cucumber soaked in brine|Something to eat
POPCORN|Half of it ends up in the couch|The movie theater snack|Something to eat
NOODLES|Slurping is a compliment|Long pasta or ramen strands|Something to eat
CHEESE|The answer to most problems|Cheddar, brie or gouda|Something to eat
MUFFIN|A cupcake that went to business school|A small breakfast bread, often blueberry|Something to eat
AVOCADO|Ripe for eleven minutes|The green fruit in guacamole|Something to eat
PRETZEL|Dough doing yoga|A salty twisted snack|Something to eat
SUSHI|Fish in a tiny sleeping bag|Japanese rolls of rice and fish|Something to eat
COFFEE|A hug that also yells|A hot caffeinated morning drink|Something to drink
LATTE|Mostly milk, and proud of it|Espresso with steamed milk|Something to drink
JUICE|Fruit without the commitment|What you squeeze from oranges|Something to drink
TEAPOT|Short, stout, and easily steamed|It holds hot tea|Around the house
REMOTE|Last seen under a cushion|It changes the channel|Around the house
PILLOW|Has a cold side, everybody wants it|You rest your head on it|Around the house
LAUNDRY|It's never actually done|Clothes that need washing|Around the house
TOASTER|Startles you every morning|It browns your bread|Around the house
COUCH|Where plans go to be canceled|A sofa|Around the house
MIRROR|It's honest, unfortunately|You see your reflection in it|Around the house
SLIPPER|One is always missing|A soft indoor shoe|Something to wear
JEANS|The after-dinner enemy|Blue denim pants|Something to wear
SANDALS|Winter shoes in San Diego|Open-toed summer shoes|Something to wear
BEANIE|Hides the haircut|A snug knit cap|Something to wear
TUXEDO|What penguins and grooms agree on|A fancy black suit|Something to wear
BEACH|You'll bring some of it home in your car|Sand meets the ocean here|A place
AIRPORT|Where 6 a.m. beer is fine|You catch a flight here|A place
LIBRARY|Shhh|You borrow books here|A place
MUSEUM|Exit through the gift shop|You see art and dinosaurs here|A place
PARIS|Where even the bread is dramatic|The city with the Eiffel Tower|A place
HAWAII|You'll come back relaxed and pink|The Aloha State|A place
CASINO|They'd love for you to stay|Slot machines and card tables|A place
THEATER|Please silence your aunt|You watch plays or movies here|A place
KITCHEN|Every party ends up here|The room where you cook|A place
OTTER|Holds hands while it naps|A playful, furry river or sea mammal|Animals
KITTEN|Tiny, adorable, full of knives|A baby cat|Animals
PUPPY|Your shoes are in danger|A baby dog|Animals
GIRAFFE|Never needs a ladder|The tallest animal|Animals
PARROT|Repeats things you wish it hadn't|A colorful talking bird|Animals
DOLPHIN|The ocean's show-off|A clever, leaping sea mammal|Animals
TURTLE|Never late, by its own schedule|It carries its shell|Animals
RACCOON|A burglar who dresses the part|A masked trash bandit|Animals
RABBIT|Two of them won't be two for long|It hops and loves carrots|Animals
OCTOPUS|Great at hugs, terrible at gloves|A sea creature with eight arms|Animals
DANCING|What happens at weddings after ten|Moving to music|Things people do
NAPPING|A meeting with your eyelids|Sleeping in the daytime|Things people do
COOKING|Guessing, with heat|Making dinner|Things people do
HIKING|Walking, but with bragging|Walking a mountain trail|Things people do
SINGING|Sounds better in the shower|Making music with your voice|Things people do
TEXTING|Why nobody calls anymore|Typing messages on a phone|Things people do
PACKING|Seven outfits for a two-day trip|Filling a suitcase|Things people do
LAUGH|The best thing to do till you snort|What you do at a good joke|Things people do
GUITAR|Six strings and one friend who won't stop|You strum it|Music and movies
PIANO|Eighty-eight chances to get it wrong|It has black and white keys|Music and movies
COMEDY|If you have to explain it, it isn't|A funny movie or show|Music and movies
SEQUEL|Rarely as good, always as loud|The second movie|Music and movies
DRUMMER|The neighbors know his name|He keeps the beat|Music and movies
MUSICAL|People sing about their problems|A play full of songs|Music and movies
SISTER|Knows too much|A female sibling|Who is it?
BROTHER|Ate the last one and denies it|A male sibling|Who is it?
COUSIN|Your first partner in crime|Your aunt's child|Who is it?
TEACHER|Has eyes in the back of the head|Works in a classroom|Who is it?
DENTIST|Asks questions while your mouth is full|Cleans your teeth|Who is it?
PIRATE|Bad manners, great hats|A sailor who hunts treasure|Who is it?
WIZARD|Beard, robe, unexplained smoke|He casts spells|Who is it?
SUNSET|Same show nightly, still gets applause|When the day ends in color|Out in nature
RAINBOW|Refund for a rainy day|Seven colors in the sky|Out in nature
VOLCANO|A mountain with a temper|It erupts with lava|Out in nature
CACTUS|A plant that means it|A spiky desert plant|Out in nature
FLOWERS|An apology in a vase|Roses and tulips|Out in nature
WEDDING|One cake, two families, open bar|Two people say "I do"|Celebrations
BALLOON|One breath away from trouble|You blow it up for a party|Celebrations
PICNIC|Ants were invited too|A meal on a blanket outside|Celebrations`.split('\n').map(l=>l.split('|'));
// Wheel phrases: theme | phrase | category
const PHRASES=`E|A PENNY FOR YOUR THOUGHTS|Saying
E|THE EARLY BIRD GETS THE WORM|Saying
E|WHEN PIGS FLY|Saying
E|SPILL THE BEANS|Saying
E|DON'T COUNT YOUR CHICKENS|Saying
E|THE ELEPHANT IN THE ROOM|Saying
E|BARKING UP THE WRONG TREE|Saying
E|LET SLEEPING DOGS LIE|Saying
E|TOO MANY COOKS IN THE KITCHEN|Saying
E|THE BEST THING SINCE SLICED BREAD|Saying
E|SECOND HELPING OF DESSERT|Food and drink
E|WARM CHOCOLATE CHIP COOKIES|Food and drink
E|GRILLED CHEESE AND TOMATO SOUP|Food and drink
E|EXTRA GUACAMOLE PLEASE|Food and drink
E|BREAKFAST FOR DINNER|Food and drink
E|LOSING MY GLASSES ON MY HEAD|What are you doing?
E|SINGING IN THE CAR|What are you doing?
E|WALKING ON THE BEACH|What are you doing?
E|CALLING MY MOTHER|What are you doing?
E|HUNTING FOR THE REMOTE|What are you doing?
E|TAKING A VERY LONG NAP|What are you doing?
E|GOLDEN GATE BRIDGE|Place
E|THE GRAND CANYON|Place
E|BACK ROW OF THE THEATER|Place
E|A CABIN IN THE WOODS|Place
E|MY FAVORITE AUNT|Person
E|THE LIFE OF THE PARTY|Person
E|NOSY NEXT DOOR NEIGHBOR|Person
E|FAMILY GAME NIGHT|Event
E|SURPRISE BIRTHDAY PARTY|Event
H|FESTIVAL OF LIGHTS|Event
H|SPIN THE DREIDEL|What are you doing?
H|A GREAT MIRACLE HAPPENED THERE|Saying
H|LATKES WITH SOUR CREAM|Food and drink
H|EIGHT CRAZY RELATIVES|People
H|WAX ON THE GOOD TABLECLOTH|Uh-oh
H|CHOCOLATE GELT FOR BREAKFAST|Food and drink
H|LIGHTING THE LAST CANDLE|What are you doing?
C|UNTANGLING THE LIGHTS|What are you doing?
C|MILK AND COOKIES FOR SANTA|Food and drink
C|UGLY SWEATER PARTY|Event
C|LAST MINUTE SHOPPING|What are you doing?
C|KISS UNDER THE MISTLETOE|What are you doing?
C|TWELVE DRUMMERS DRUMMING|People
C|GINGERBREAD HOUSE COLLAPSE|Uh-oh
C|TEARING OPEN PRESENTS|What are you doing?`.split('\n').map(l=>l.split('|'));
