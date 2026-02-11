// src/modules/assessments/basic-mr/data/assessmentData.js
export const assessmentDomains = {
    motor: {
        name: 'Motor (M)',
        items: [
            { id: 1, text: 'Retains two one inch cubes in one hand for 30 seconds' },
            { id: 2, text: 'Claps hands' },
            { id: 3, text: 'Crawls a distance of 5 feet or more' },
            { id: 4, text: 'When made to stand, stands without support' },
            { id: 5, text: 'Puts small objects into a container' },
            { id: 6, text: 'Uses thumb and index finger to pick up objects' },
            { id: 7, text: 'From sitting position is able to stand' },
            { id: 8, text: 'From standing position, bends knees to squatting position' },
            { id: 9, text: 'Throws ball in any direction' },
            { id: 10, text: 'Walks for minimum 5-10 steps' },
            { id: 11, text: 'Kicks ball in any direction' },
            { id: 12, text: 'Runs for minimum ten steps' },
            { id: 13, text: 'Climbs up chair' },
            { id: 14, text: 'Climbs upstairs using alternate feet' },
            { id: 15, text: 'Pours liquid from one glass to another without spilling' },
            { id: 16, text: 'Climbs down the stairs using alternate feet' },
            { id: 17, text: 'Turns pages singly from a book' },
            { id: 18, text: 'Jumps off the ground with both feet' },
            { id: 19, text: 'Opens the door' },
            { id: 20, text: 'Does simple physical exercises' },
            { id: 21, text: 'Throws ball atleast five metres away before first bounce' },
            { id: 22, text: 'Catches ball' },
            { id: 23, text: 'Swings for at least 2-3 minutes' },
            { id: 24, text: 'Wipes blackboard clean using duster' },
            { id: 25, text: 'Pushes a cycle tyre (male)/ plays 5 stones (female)' },
            { id: 26, text: 'Climbs atleast eight to ten steps of a slide or ladder' },
            { id: 27, text: 'Stands on one foot for minimum 30 seconds' },
            { id: 28, text: 'Jumps from a height of 2 feet' },
            { id: 29, text: 'Folds paper and inserts into an envelope' },
            { id: 30, text: 'Walks on straight line for atleast 5-10 steps' },
            { id: 31, text: 'Plays marbles (male)/hopscotch (female)' },
            { id: 32, text: 'Tears off a perforated sheet' },
            { id: 33, text: 'Throws ball into a basket' },
            { id: 34, text: 'Cuts along a straight line using scissors' },
            { id: 35, text: 'Hops on one foot for minimum 30 seconds' },
            { id: 36, text: 'Plays ring games' },
            { id: 37, text: 'Threads a medium sized needle' },
            { id: 38, text: 'Strikes and lights a match stick within two attempts' },
            { id: 39, text: 'Rides a bicycle' },
            { id: 40, text: 'Skips' }
        ]
    },
    adl: {
        name: 'Activities of Daily Living (ADL)',
        subcategories: {
            eating: {
                name: 'Eating',
                items: [
                    { id: 1, text: 'Swallows liquid or semi-solid foods' },
                    { id: 2, text: 'Drinks from cup or glass' },
                    { id: 3, text: 'Discriminates eatables and non-eatables' },
                    { id: 4, text: 'Chews solid foods' },
                    { id: 5, text: 'Picks up food with fingers and puts in mouth' },
                    { id: 6, text: 'Peels banana/orange skin' },
                    { id: 7, text: 'Sucks water/liquid through a straw' },
                    { id: 8, text: 'Mixes rice, dal and eats with hand/spoon' }
                ]
            },
            toiletting: {
                name: 'Toiletting',
                items: [
                    { id: 9, text: 'Indicates need to go to toilet' },
                    { id: 10, text: 'Reaches the toilet' },
                    { id: 11, text: 'Removes underware/pant before sitting on toilet seat' },
                    { id: 12, text: 'Washes self after use of the toilet' },
                    { id: 13, text: 'Flushes toilet after use' }
                ]
            },
            brushing: {
                name: 'Brushing',
                items: [
                    { id: 14, text: 'Wipes hands with towel/cloth' },
                    { id: 15, text: 'Washes hands with soap and water' },
                    { id: 16, text: 'Brushes teeth' },
                    { id: 17, text: 'Spits paste' },
                    { id: 18, text: 'Cleans the tongue' },
                    { id: 19, text: 'Applies paste on the tooth brush' }
                ]
            },
            bathing: {
                name: 'Bathing',
                items: [
                    { id: 20, text: 'Pours water on self for bathing' },
                    { id: 21, text: 'Wipes face with towel/cloth' },
                    { id: 22, text: 'Washes face with soap and water' },
                    { id: 23, text: 'Uses towel for drying body' },
                    { id: 24, text: 'Removes soap from body with water' },
                    { id: 25, text: 'Applies soap on body' }
                ]
            },
            dressing: {
                name: 'Dressing',
                items: [
                    { id: 26, text: 'Takes off clothes when unbuttoned' },
                    { id: 27, text: 'Puts on underpants or elastic knickers' },
                    { id: 28, text: 'Unbuttons clothing' },
                    { id: 29, text: 'Puts on shirt/frock (need not button)' },
                    { id: 30, text: 'Puts slippers on correct feet' },
                    { id: 31, text: 'Buttons own clothing' },
                    { id: 32, text: 'Puts on pullover shirt/skirt and blouse' },
                    { id: 33, text: 'Laces shoes or buckles sandals' },
                    { id: 34, text: 'Ties knots' }
                ]
            },
            grooming: {
                name: 'Grooming',
                items: [
                    { id: 35, text: 'Applies powder on face/body' },
                    { id: 36, text: 'Oils hair' },
                    { id: 37, text: 'Cuts nails with nailcutter/scissors' },
                    { id: 38, text: 'Puts on wrist watch' },
                    { id: 39, text: 'Plaits hair (female)/Combs hair with parting (males)' },
                    { id: 40, text: 'Looks after menstrual hygiene(Female)/Shaves (male)' }
                ]
            }
        }
    },
    language: {
        name: 'Language (L)',
        note: 'For a child who is unable to speak, identification or gestural indication is sufficient to pass the items in this domain',
        items: [
            { id: 1, text: 'Locates items/persons on command by looking at them' },
            {
                id: 2,
                text: 'Responds to verbal or gestural commands. (any five)',
                examples: ['Come', 'Go', 'Look', 'Give', 'Stop']
            },
            {
                id: 3,
                text: 'Follows simple commands that call for action. (any five)',
                examples: ['Get me the ball', 'Give me the book', 'Close the door', 'Wipe your face', 'Stand up']
            },
            {
                id: 4,
                text: 'Points to body parts (any five)',
                examples: ['Eyes', 'Ears', 'Nose', 'Hair', 'Lips', 'Legs', 'Head', 'Hands']
            },
            {
                id: 5,
                text: 'Points to familiar objects (any ten)',
                examples: ['Chair', 'Frock', 'Pen', 'Pencil', 'Fan', 'Book', 'Doll', 'Light', 'Shirt', 'Plate', 'Tumbler']
            },
            {
                id: 6,
                text: 'Points to pictures in a book (any ten)',
                examples: ['Animals', 'Objects', 'People', 'Actions']
            },
            {
                id: 7,
                text: 'Follows "WHOSE" questions (any five)',
                examples: ['Whose bag is this?', 'Whose book is this?', 'Whose pencil is this?', 'Whose tiffin box is this?']
            },
            {
                id: 8,
                text: 'Follows postpositions (any ten)',
                subcategories: {
                    on: { name: 'On', examples: ['Put the toy on the table', 'Put the book on the table'] },
                    in: { name: 'In', examples: ['Put the tiffin box in the bag', 'Put the bead in the box/container'] },
                    under: { name: 'Under', examples: ['Put the doll under the table', 'Put the paper under the book'] }
                }
            },
            {
                id: 9,
                text: 'Follows two step directions (any five)',
                examples: ['Close the door and bring the book', 'Keep the book in the bag and get the chalkpiece']
            },
            {
                id: 10,
                text: 'Follows "Which" questions (any five)',
                examples: ['Which book have you written your home work?', 'Which teacher did you talk to?', 'Which water bottle is yours?']
            },
            {
                id: 11,
                text: 'Follows "Why" questions (any five)',
                examples: ['Why do we wear warm clothes in winter?', 'Why do we carry an umbrella?', 'Why do we go to school?']
            },
            {
                id: 12,
                text: 'Follows adjectives (any ten)',
                subcategories: {
                    bigSmall: { name: 'Big-Small', examples: ['Show me which of these two pencils is bigger?', 'Get me the smaller of the two balls'] },
                    upDown: { name: 'Up-Down', examples: ['Throw the ball up', 'Put your hands up/Put your hands down'] }
                }
            },
            {
                id: 13,
                text: 'Follows concept of whole/part (any five)',
                examples: ['This is a whole chappati, this is a part of it', 'This is a whole chalkpiece, this is a part of it']
            },
            {
                id: 14,
                text: 'Follows three step directions (any five)',
                examples: ['Keep the pen on the table, close the door and bring your book', 'Open your book, keep the pencil in your bag and stand up with folded hands']
            },
            {
                id: 15,
                text: 'Identifies first middle and last in a group (any ten)',
                subcategories: {
                    first: { name: 'First', examples: ['Keep the book in the middle of the pen and eraser', 'Who is standing first in the line'] },
                    middle: { name: 'Middle', examples: ['Go and sit in the middle of ___ and ___'] },
                    last: { name: 'Last', examples: ['Go and sit in the last chair'] }
                }
            },
            {
                id: 16,
                text: 'Follows left-right (all correct in 5 trials)',
                subcategories: {
                    left: { name: 'Left', examples: ['Show your left hand', 'Who is sitting left to you', 'Show your left ear'] },
                    right: { name: 'Right', examples: ['Show your right leg', 'Show your right eye', 'Who is sitting right to you'] }
                }
            },
            {
                id: 17,
                text: 'Follows sight words (any five)',
                examples: ['DANGER', 'TOILET', 'PULL', 'EXIT', 'PUSH', 'POISON', 'LADIES', 'ENQUIRY', 'GENTS']
            },
            {
                id: 18,
                text: 'Arranges picture after listening to a story (any five)',
                examples: ['Brainy crow', 'Sour grapes', 'Golden eggs']
            },
            {
                id: 19,
                text: 'Follows traffic signs/signals (any five)',
                examples: ['What does Red light indicate?', 'What does Yellow light indicate?', 'What does Green light indicate?', 'What is a Speed breaker?']
            },
            {
                id: 20,
                text: 'Follows voting rights (all correct in 5 trials)',
                examples: ['Why do we have elections?', 'When do we have elections?', 'Who can vote in the elections?', 'Where to go for voting?', 'How to vote in the elections?']
            },
            {
                id: 21,
                text: 'Imitates vowel sounds (all five)',
                examples: ['a', 'e', 'i', 'o', 'u']
            },
            { id: 22, text: 'Uses Yes/No by nodding of head' },
            {
                id: 23,
                text: 'Indicates basic needs by pointing or gesturing. (any five)'
            },
            {
                id: 24,
                text: 'Speaks single words meaningfully (any five)',
                examples: ['Akka', 'Mama', 'Papa']
            },
            { id: 25, text: 'When asked tells own name' },
            {
                id: 26,
                text: 'Imitates sounds of animals & inanimate objects (any five)',
                examples: ['Cat', 'Cow', 'Dog', 'Train', 'Lion', 'Automobile']
            },
            {
                id: 27,
                text: 'Uses two word phrases (any five)',
                examples: ['Mummy milk', 'Daddy come']
            },
            {
                id: 28,
                text: 'Tells use of familiar objects (any five)',
                examples: ['Chair', 'Spoon', 'Doll', 'Pencil']
            },
            {
                id: 29,
                text: 'Describes action pictures (any ten)',
                examples: ['Eating', 'Skipping', 'Playing', 'Combing', 'Bathing', 'Brushing', 'Sleeping', 'Reading', 'Studying', 'Praying']
            },
            {
                id: 30,
                text: 'Uses words to indicate commands (any five)'
            },
            {
                id: 31,
                text: 'Identifies sex (all correct in 5 trials)',
                examples: ['Are you a boy or girl (in case of boy)', 'Are you a girl or boy (in case of girl)', 'Is ___ a boy or a girl (Show a boy)', 'Is ___ a girl or a boy (Show a girl)']
            },
            {
                id: 32,
                text: 'Identifies/names vehicles (any five)'
            },
            {
                id: 33,
                text: 'Identifies/names animals (any five)'
            },
            {
                id: 34,
                text: 'Identifies/names vegetables (any five)'
            },
            {
                id: 35,
                text: 'Identifies/names fruits (any five)'
            },
            { id: 36, text: 'Recites rhymes of atleast 3-4 lines' },
            {
                id: 37,
                text: 'Uses adjectives: (any ten)',
                subcategories: {
                    longShort: { name: 'Long-Short', examples: ['Who has long hair in the class?', 'Show me the shortest person in the class?'] },
                    roughSmooth: { name: 'Rough-Smooth', examples: ['Give me the rough paper out of the two papers', 'Which of the piece of cloth is smooth'] },
                    cleanDirty: { name: 'Clean-Dirty', examples: ['Show me which of these two handkerchiefs is dirty?', 'Show me which of these two glasses of water is clean?'] }
                }
            },
            {
                id: 38,
                text: 'Uses complex sentences (any five)'
            },
            {
                id: 39,
                text: 'Narrates simple jokes (any five)'
            },
            { id: 40, text: 'Carries on simple conversation' }
        ]
    },
    readingWriting: {
        name: 'Reading-Writing (RW)',
        note: 'While assessing a child on this domain, the teacher should assess in Capital/Small letter depending on what the particular child is more familiar with or exposed to.',
        items: [
            {
                id: 1,
                text: 'Matches similar objects (any five)',
                examples: ['A key to a key', 'A pen to a pen']
            },
            {
                id: 2,
                text: 'Matches objects to pictures (any five)'
            },
            {
                id: 3,
                text: 'Matches colours (any five)',
                examples: ['Red', 'Blue', 'Green', 'Yellow']
            },
            { id: 4, text: 'Recognises his/her name. (correct in all 5 trials)' },
            { id: 5, text: 'Reads own name' },
            {
                id: 6,
                text: 'Sorts pictures (any five)',
                subcategories: {
                    animals: { name: 'Animals' },
                    fruits: { name: 'Fruits' },
                    vehicles: { name: 'Vehicles' },
                    vegetables: { name: 'Vegetables' }
                }
            },
            {
                id: 7,
                text: 'Matches words (any five)',
                examples: ['Bat', 'Mat', 'Cat', 'Rat', 'Hat', 'Mug', 'Rug']
            },
            {
                id: 8,
                text: 'Identifies colours (any five)'
            },
            {
                id: 9,
                text: 'Names colours (any five)'
            },
            {
                id: 10,
                text: 'Identifies/reads printed words (any five)',
                examples: ['ball', 'tube', 'plug', 'fire', 'stop']
            },
            { id: 11, text: 'Identifies/reads names of parents (all correct in 5 trials)' },
            {
                id: 12,
                text: 'Reads two-word phrases (any five)',
                examples: ['The cat', 'My ball', 'A bat']
            },
            { id: 13, text: 'Identifies/reads own address (all correct in 5 trials)' },
            {
                id: 14,
                text: 'Identifies/reads names of family members/friends (any five)'
            },
            {
                id: 15,
                text: 'Reads short sentences (any five)',
                examples: ['This is a cat.', 'The cat is on the mat.', 'Put a pen in the box.', 'The monkey is sitting on the tree']
            },
            {
                id: 16,
                text: 'Reads sign boards (any five)',
                examples: ['Hospital', 'Police Station', 'School', 'Hotel', 'Post office', 'Medical shop', 'Bank']
            },
            {
                id: 17,
                text: 'Reads small paragraphs (all three correctly with maximum of 10 errors)',
                examples: ['Paragraph One', 'Paragraph Two', 'Paragraph Three']
            },
            { id: 18, text: 'Reads large print from magazines, newspapers, etc.' },
            {
                id: 19,
                text: 'Reads medium sized handwritten paragraphs. (any three with maximum of 10 errors)'
            },
            { id: 20, text: 'Reads short news item from a newspapers.' },
            { id: 21, text: 'Scribbles.' },
            { id: 22, text: 'Traces along a straight line.' },
            { id: 23, text: 'Traces along a circular object (2-3")' },
            { id: 24, text: 'Traces alphabets of own name' },
            { id: 25, text: 'Copies alphabets of own name' },
            { id: 26, text: 'Copies a straight line' },
            { id: 27, text: 'Copies circle' },
            { id: 28, text: 'Draws a line connecting 3 dots' },
            { id: 29, text: 'Writes own name' },
            { id: 30, text: 'Copies a square' },
            { id: 31, text: 'Copies a triangle' },
            { id: 32, text: 'Copies own address' },
            { id: 33, text: 'Writes own address' },
            {
                id: 34,
                text: 'Copies printed sentences (any five)',
                examples: ['There are apples, mangoes and bananas in the basket.', 'What is the Capital of India? Delhi is the Capital of India.', 'Hello! How are you? I am fine, thank you!']
            },
            {
                id: 35,
                text: 'Dictation of words (any five)'
            },
            {
                id: 36,
                text: 'Dictation of sentences (any five)'
            },
            { id: 37, text: 'Writes a letter.' },
            { id: 38, text: 'Fills in an application.' },
            {
                id: 39,
                text: 'Composition (minimum 40 words on any one topic, maximum 3 errors permitted)',
                examples: ['My Pet', 'My Home', 'My School']
            },
            { id: 40, text: 'Writes a leave letter.' }
        ]
    },
    numbersTime: {
        name: 'Numbers-Time (NT)',
        note: 'For some of the items in this domain, if the child uses his fingers/lines/objects as clues for calculation it should be scored as "clueing". To score "independent", the child should pass the required number of items given in the record booklet.',
        items: [
            { id: 1, text: 'Rote counts 1-5.' },
            { id: 2, text: 'Separates one object from a group upon request.' },
            { id: 3, text: 'Discriminates between less and more.' },
            { id: 4, text: 'Matches identical number of concrete objects.' },
            { id: 5, text: 'Recognises written numbers from 1-10.' },
            { id: 6, text: 'Writes numbers one to ten' },
            {
                id: 7,
                text: 'Picks up specified number of objects upto five.',
                examples: ['2', '5', '4', '3', '1']
            },
            { id: 8, text: 'Arranges number symbols sequentially from 1-5 in an order.' },
            { id: 9, text: 'Follows directions to fill upto half glass.' },
            {
                id: 10,
                text: 'Adds single digit numbers within ten (any five)',
                examples: ['3+2', '4+3', '3+7', '5+0']
            },
            {
                id: 11,
                text: 'Subtracts single digit numbers within ten (any five)',
                examples: ['3-2', '6-4', '9-2', '4-0']
            },
            {
                id: 12,
                text: 'Writes numerals above ten on dictation (any ten)'
            },
            {
                id: 13,
                text: 'Does two digit additions without carry over (any five)',
                examples: ['44+22', '25+62', '57+20', '40+36']
            },
            {
                id: 14,
                text: 'Does two digit subtractions without borrowing (any five)',
                examples: ['75-23', '36-24', '56-20', '84-60']
            },
            {
                id: 15,
                text: 'Does two digit additions with carry over (any five)',
                examples: ['27+15', '39+28', '53+69', '89+17']
            },
            {
                id: 16,
                text: 'Does two digit subtractions with borrowing (any five)',
                examples: ['81-25', '64-47', '70-27', '40-18']
            },
            {
                id: 17,
                text: 'Identifies/names math symbols (any five)',
                examples: ['+', '-', '=', 'x']
            },
            {
                id: 18,
                text: 'Measures liquid using measuring cups (all correct in three trials)',
                examples: ['1 litre', '1/2 litre', '3/4 litre', '1/4 litre']
            },
            {
                id: 19,
                text: 'Weighs objects using weighing scale (all correct in three trials)',
                examples: ['50 gms', '100 gms', '200 gms']
            },
            { id: 20, text: 'Uses calculator for basic arithmetic operations.' },
            { id: 21, text: 'Associates time/events to routine school activities' },
            { id: 22, text: 'Associates watch/clock with time' },
            {
                id: 23,
                text: 'Follows \'now\', \'later\', \'hurry\', \'wait\' (any ten)',
                subcategories: {
                    now: { name: 'Now', examples: [] },
                    later: { name: 'Later', examples: [] },
                    hurry: { name: 'Hurry', examples: [] },
                    wait: { name: 'Wait', examples: [] }
                }
            },
            {
                id: 24,
                text: 'Tells correctly if it is day or night (correct in all 5 trials)',
                examples: ['Is it day or night?', 'Is it night or day?']
            },
            {
                id: 25,
                text: 'Tells correctly if it is morning or evening (correct in all 5 trials)',
                examples: ['Is it morning or evening?', 'Is it evening or morning?']
            },
            {
                id: 26,
                text: 'Follows yesterday, today and tomorrow (any ten)',
                subcategories: {
                    yesterday: { name: 'Yesterday', examples: ['What did you eat yesterday?'] },
                    today: { name: 'Today', examples: ['What did you eat today?'] },
                    tomorrow: { name: 'Tomorrow', examples: [] }
                }
            },
            { id: 27, text: 'Tells hour and minute hands on the clock' },
            {
                id: 28,
                text: 'Names/identifies days of week (all correct)',
                examples: ['Rote recitation', 'What comes after Tuesday', 'What comes after Saturday', 'What comes before Wednesday', 'What comes before Sunday']
            },
            { id: 29, text: 'Counts by five\'s' },
            {
                id: 30,
                text: 'Tells time by the hour (all correct)',
                examples: ['3\'O Clock', '12\'O Clock', '9\'O Clock', '7\'O Clock', '6\'O Clock', '1\'O Clock']
            },
            { id: 31, text: 'Tells own age in years' },
            {
                id: 32,
                text: 'Names/identifies months of year (all correct)',
                examples: ['Rote recitation', 'What comes after March', 'What comes after December', 'What comes before September', 'What comes before January']
            },
            {
                id: 33,
                text: 'Associates time with work routine (any five)',
                examples: ['What time do you go to school?', 'What time do you have your breakfast?', 'What time do you go to bed?', 'What time do you have your dinner?']
            },
            {
                id: 34,
                text: 'Tells time by quarter hour (all correct)',
                examples: ['2.30', '6.30', '12.15', '3.15', '12.45', '9.45']
            },
            { id: 35, text: 'Tells date of birth' },
            {
                id: 36,
                text: 'Tells day, date, month and year (all correct)',
                examples: ['What day is today?', 'What is the date today?', 'What is the present month?', 'Which year is going on?']
            },
            { id: 37, text: 'Reads and uses a calender (correct in all 5 trials)' },
            {
                id: 38,
                text: 'Tells time to the minutes on the clock (any five)',
                examples: ['11.12', '12.22', '7.16', '4.25']
            },
            { id: 39, text: 'Reminds on prefixed time' },
            {
                id: 40,
                text: 'Sets watch to correct time (any five)',
                examples: ['9.35', '2.18', '12.20', '7.12', '1.50', '3.48']
            }
        ]
    },
    domesticSocial: {
        name: 'Domestic-Social (DS)',
        items: [
            { id: 1, text: 'Keeps things at places when asked to' },
            { id: 2, text: 'Collects waste and puts away in the waste paper basket' },
            { id: 3, text: 'Dusts/wipes table, chairs etc.' },
            { id: 4, text: 'Waters plants' },
            { id: 5, text: 'Folds own clothing' },
            { id: 6, text: 'Sweeps floor using a broom' },
            { id: 7, text: 'Wets/mops floor' },
            { id: 8, text: 'Serves eatables' },
            { id: 9, text: 'Washes utensils' },
            { id: 10, text: 'Washes clothes' },
            { id: 11, text: 'Cuts vegetables' },
            { id: 12, text: 'Lights a kerosene/gas stove' },
            { id: 13, text: 'Prepares tea or coffee' },
            { id: 14, text: 'Prepares dough for chapa/puris' },
            { id: 15, text: 'Prepares simple breakfast items' },
            { id: 16, text: 'Sews buttons' },
            { id: 17, text: 'Cooks rice or other food items' },
            { id: 18, text: 'Prepares a curry or sabji' },
            { id: 19, text: 'Irons own cotton clothes' },
            { id: 20, text: 'Prepares a complete meal' },
            { id: 21, text: 'Responds with correct gesture when said ta-ta' },
            { id: 22, text: 'Responds to own name by turning his/her head' },
            { id: 23, text: 'Identifies teacher by her name' },
            { id: 24, text: 'Goes inside school yard and comes back' },
            { id: 25, text: 'Shares food/toys with other children' },
            { id: 26, text: 'Greets others' },
            { id: 27, text: 'Seeks permission to go out' },
            { id: 28, text: 'Sings/dances with music' },
            { id: 29, text: 'Offers help to teachers in classroom/school chores' },
            {
                id: 30,
                text: 'Knows duties of various occupations (any five)',
                examples: ['Postman', 'Milkman', 'Newspaper boy', 'Policeman', 'Doctor']
            },
            { id: 31, text: 'Waits for his turn with 4 to 5 other children' },
            { id: 32, text: 'Plays with 4-5 children' },
            { id: 33, text: 'Comes and goes to school unattended when the school is within the same neighbourhood' },
            { id: 34, text: 'Says \'please\', and \'thank you\'' },
            {
                id: 35,
                text: 'Introduces himself to others (any five)',
                examples: ['What is your name?', 'How old are you?', 'Where do you stay?', 'What is your father/mother\'s name?', 'What is the name of your school?']
            },
            { id: 36, text: 'Plays with children for 20 minutes in cooperative play/activity' },
            { id: 37, text: 'Can cross road' },
            { id: 38, text: 'Goes to home from school or vice versa outside his neighbourhood' },
            { id: 39, text: 'Receives and gives message taken on phone or in person' },
            { id: 40, text: 'Travels in a bus on own' }
        ]
    },
    preVocationalMoney: {
        name: 'Pre-Vocational-Money (PV)',
        items: [
            { id: 1, text: 'Carries notice/messages from one classroom to another' },
            { id: 2, text: 'Brush paints' },
            { id: 3, text: 'Uses a pencil sharpener' },
            { id: 4, text: 'Sticks using gum or glue' },
            { id: 5, text: 'Cuts simple shapes' },
            { id: 6, text: 'Rings school bell on time' },
            { id: 7, text: 'Clips using stapler' },
            { id: 8, text: 'Makes holes using punching machine' },
            { id: 9, text: 'Stacks objects into groups' },
            { id: 10, text: 'Puts away things in appropriate places after use' },
            { id: 11, text: 'Assembles similar objects of three to four sizes' },
            { id: 12, text: 'Nails and hangs a calendar' },
            { id: 13, text: 'Uses a screw driver to insert or remove screws' },
            {
                id: 14,
                text: 'Tells date of National festivals (all correct)',
                examples: ['Independence day', 'Republic day', 'Children\'s day', 'Gandhi Jayanthi']
            },
            { id: 15, text: 'Makes a garland of flowers using thread' },
            { id: 16, text: 'Applies medicine on a cut' },
            { id: 17, text: 'Does simple hemming work' },
            { id: 18, text: 'Plants a sapling' },
            {
                id: 19,
                text: 'Tells names of important people (all correct)',
                examples: ['President', 'Vice-President', 'Prime minister', 'Governor', 'Chief minister']
            },
            { id: 20, text: 'Wraps a gift box' },
            { id: 21, text: 'Sorts coins from other similar metal objects' },
            { id: 22, text: 'Aware that money can buy things' },
            { id: 23, text: 'Keeps money safely' },
            { id: 24, text: 'Selects a rupee note from other paper objects' },
            {
                id: 25,
                text: 'Sorts out mixed coins (all correct)',
                examples: ['Isolates five 5 ps.coins', 'Isolates five 10 ps.coins', 'Isolates five 20 ps.coins', 'Isolates five 25 ps. coins', 'Isolates five 50 ps. coins', 'Isolates five 1.00 Re. coins']
            },
            {
                id: 26,
                text: 'Identifies/names all denominations of coins (all correct)',
                examples: ['5 ps', '10 ps', '20 ps', '25 ps', '50 ps', '1 Re']
            },
            {
                id: 27,
                text: 'Identifies/names currency notes upto ten (all correct)',
                examples: ['Re.1', 'Rs.2', 'Rs.5', 'Rs.10']
            },
            { id: 28, text: 'Rank orders coins' },
            { id: 29, text: 'Adds collects coins to make a rupee' },
            { id: 30, text: 'Makes purchases within 1 Re' },
            { id: 31, text: 'Makes purchases within 1 Re. with correct change' },
            { id: 32, text: 'Makes purchases upto Rs.2 with correct change' },
            {
                id: 33,
                text: 'Knows transactional value for items below Rs.10/- (any five)',
                examples: ['What is the cost of a pencil?', 'What is the cost of a note book?']
            },
            { id: 34, text: 'Calculates change upto 10 rupees' },
            { id: 35, text: 'Makes purchases upto Rs.5 with correct change' },
            { id: 36, text: 'Makes purchases upto Rs.10 with correct change' },
            {
                id: 37,
                text: 'Knows transactional value of items above Rs.10/- (any five)'
            },
            { id: 38, text: 'Maintains account of money in a piggy bank' },
            { id: 39, text: 'Deposits money in a bank' },
            { id: 40, text: 'Withdraws money from bank' }
        ]
    }
};

export const behaviouralDomains = {
    violentDestructive: {
        name: 'Violent and Destructive Behaviour',
        items: [
            { id: 1, text: 'Kicks others' },
            { id: 2, text: 'Pushes others' },
            { id: 3, text: 'Pinches others' },
            { id: 4, text: 'Pulls hair, ear, body parts of others' },
            { id: 5, text: 'Slaps others' },
            { id: 6, text: 'Hits others' },
            { id: 7, text: 'Spits on others' },
            { id: 8, text: 'Bangs objects' },
            { id: 9, text: 'Slams doors' },
            { id: 10, text: 'Bites others' },
            { id: 11, text: 'Attacks or pokes others with weapon (blade, stick, pencil)' },
            { id: 12, text: 'Throws objects at others' },
            { id: 13, text: 'Tears/pulls threads from own or others clothing' },
            { id: 14, text: 'Tears up own or others books, papers, magazines' },
            { id: 15, text: 'Breaks objects/glass/toys' },
            { id: 16, text: 'Damages furniture' }
        ]
    },
    temperTantrums: {
        name: 'Temper Tantrums',
        items: [
            { id: 17, text: 'Cries excessively' },
            { id: 18, text: 'Screams' },
            { id: 19, text: 'Stamps feet' },
            { id: 20, text: 'Rolls on floor' }
        ]
    },
    misbehavesWithOthers: {
        name: 'Misbehaves with others',
        items: [
            { id: 21, text: 'Pulls objects from others' },
            { id: 22, text: 'Interrupts in between when others are talking' },
            { id: 23, text: 'Makes loud noise when others are working or reading' },
            { id: 24, text: 'Makes face to tease others' },
            { id: 25, text: 'Uses abusive/vulgar language' },
            { id: 26, text: 'Takes others possession without their permission openly' },
            { id: 27, text: 'Tells others what to do and wants his/her way (bossy)' }
        ]
    },
    selfInjurious: {
        name: 'Self injurious behaviours',
        items: [
            { id: 28, text: 'Bangs head' },
            { id: 29, text: 'Bites self' },
            { id: 30, text: 'Cuts or mutilates self' },
            { id: 31, text: 'Pulls own hair' },
            { id: 32, text: 'Scratches self' },
            { id: 33, text: 'Hits self' },
            { id: 34, text: 'Puts objects into eyes/nose/ear' },
            { id: 35, text: 'Eats inedible things' },
            { id: 36, text: 'Peels skin/wounds' },
            { id: 37, text: 'Bites nail' }
        ]
    },
    repetitive: {
        name: 'Repetitive behaviours',
        items: [
            { id: 38, text: 'Rocks body' },
            { id: 39, text: 'Nods head' },
            { id: 40, text: 'Sucks thumb' },
            { id: 41, text: 'Makes peculiar sounds' },
            { id: 42, text: 'Bites ends of pen/pencil' },
            { id: 43, text: 'Shakes parts of the body repeatedly' },
            { id: 44, text: 'Grinds teeth' },
            { id: 45, text: 'Swings round and round' }
        ]
    },
    odd: {
        name: 'Odd behaviours',
        items: [
            { id: 46, text: 'Laughs to self' },
            { id: 47, text: 'Laughs inappropriately' },
            { id: 48, text: 'Talks to self' },
            { id: 49, text: 'Hoards unwanted objects (sticks, thread, pieces of old clothes)' },
            { id: 50, text: 'Picks nose' },
            { id: 51, text: 'Plays with unwanted objects like chappal, strings, faeces and dirt excessively' },
            { id: 52, text: 'Kisses, hugs, and licks people unnecessarily' },
            { id: 53, text: 'Smells objects' }
        ]
    },
    hyperactivity: {
        name: 'Hyperactivity',
        items: [
            { id: 54, text: 'Does not sit at one place for required time' },
            { id: 55, text: 'Does not pay attention to what is told' },
            { id: 56, text: 'Does not continue with the task at hand for required time' }
        ]
    },
    rebellious: {
        name: 'Rebellious behaviours',
        items: [
            { id: 57, text: 'Refuses to obey commands' },
            { id: 58, text: 'Does opposite of what is requested' },
            { id: 59, text: 'Takes very long time intentionally to complete a task' },
            { id: 60, text: 'Wanders outside school' },
            { id: 61, text: 'Runs away from school' },
            { id: 62, text: 'Argues without purpose' }
        ]
    },
    antisocial: {
        name: 'Antisocial behaviours',
        items: [
            { id: 63, text: 'Lies or twists the truth to his own advantage or blames others' },
            { id: 64, text: 'Cheats in games or no sense of fair play' },
            { id: 65, text: 'Steals' },
            { id: 66, text: 'Makes obscene gestures' },
            { id: 67, text: 'Exposes body parts inappropriately' },
            { id: 68, text: 'Makes sexual advances towards members of opposite sex' },
            { id: 69, text: 'Touches own private parts in public' },
            { id: 70, text: 'Touches others private parts in public' },
            { id: 71, text: 'Gambles' }
        ]
    },
    fears: {
        name: 'Fears',
        items: [
            { id: 72, text: 'Fear of objects' },
            { id: 73, text: 'Fear of animals' },
            { id: 74, text: 'Fear of places' },
            { id: 75, text: 'Fear of persons' }
        ]
    }
};

export const scoringOptions = {
    partA: [
        { value: 5, label: 'Independent (5)', color: '#4caf50', description: 'Child performs task without any help' },
        { value: 4, label: 'Clueing (4)', color: '#8bc34a', description: 'Child needs minimal hints or cues' },
        { value: 3, label: 'Verbal Prompting (3)', color: '#ffeb3b', description: 'Child needs verbal instructions' },
        { value: 2, label: 'Physical Prompting (2)', color: '#ff9800', description: 'Child needs physical assistance' },
        { value: 1, label: 'Totally Dependent (1)', color: '#f44336', description: 'Child cannot perform task even with help' },
        { value: 0, label: 'Not Applicable (0)', color: '#9e9e9e', description: 'Task is not appropriate for this child' }
    ],
    partB: [
        { value: 0, label: 'Never (0)', color: '#4caf50', description: 'The behavior never occurs' },
        { value: 1, label: 'Occasionally (1)', color: '#ff9800', description: 'The behavior occurs sometimes' },
        { value: 2, label: 'Frequently (2)', color: '#f44336', description: 'The behavior occurs often/regularly' }
    ]
};

// export const assessmentTypes = [
//     { key: 'baseline', label: 'Baseline Assessment' },
//     { key: 'first', label: 'First Quarter Assessment' },
//     { key: 'second', label: 'Second Quarter Assessment' },
//     { key: 'third', label: 'Third Quarter Assessment' }
// ];
export const assessmentTypes = [
    { key: 'baseline', label: 'Baseline', shortLabel: 'Base' },
    { key: 'first', label: '1st Quarter', shortLabel: '1st Qtr' },
    { key: 'second', label: '2nd Quarter', shortLabel: '2nd Qtr' },
    { key: 'third', label: '3rd Quarter', shortLabel: '3rd Qtr' }
];

export const isAssessmentTypeUnlocked = (assessmentData, domainKey, items, targetAssessmentType) => {
    if (targetAssessmentType === 'baseline') return true;

    const assessmentOrder = ['baseline', 'first', 'second', 'third'];
    const targetIndex = assessmentOrder.indexOf(targetAssessmentType);

    if (targetIndex <= 0) return true;

    const previousAssessmentType = assessmentOrder[targetIndex - 1];
    const previousDomainData = assessmentData[previousAssessmentType]?.[domainKey] || {};

    // Check if all items in previous assessment are completed
    return items.length > 0 && Object.keys(previousDomainData).length === items.length;
};
