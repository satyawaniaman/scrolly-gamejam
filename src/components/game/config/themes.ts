/**
 * Game Themes Configuration
 * 
 * This file contains all theme definitions for the Emoji Match game.
 * Each theme has 5 progressive difficulty levels designed for ages 4-10.
 * 
 * To add a new theme:
 * 1. Add icons to public/icons/{theme_folder}/
 * 2. Copy the structure below
 * 3. Update id, name, bg, icon, color, and questions
 * 4. Ensure 5 questions for progressive difficulty (L1→L2→L3→L4→L5)
 */

// TypeScript types
export interface Question {
    word: string;
    correct: string;
    options: string[];
}

export interface Theme {
    id: string;
    name: string;
    bg: string;
    icon: string;
    color: string;
    questions: Question[];
}

export type ThemeId = 'animals' | 'food' | 'space' | 'tech' | 'sports' | 'emotions' | 'nature';

export interface RoundSetting {
    timer: number;
    optionsCount: number;
}

// Game Configuration Constants
export const TOTAL_ROUNDS = 5;

// Progressive Difficulty Settings
// Timer decreases: 5s, 5s, 4s, 3s, 2s across levels
export const ROUND_SETTINGS: Record<number, RoundSetting> = {
    0: { timer: 5, optionsCount: 3 },  // Level 1: Obvious recognition
    1: { timer: 5, optionsCount: 3 },  // Level 2: Same category
    2: { timer: 4, optionsCount: 3 },  // Level 3: Visually similar
    3: { timer: 3, optionsCount: 3 },  // Level 4: Functional distinction
    4: { timer: 2, optionsCount: 3 }   // Level 5: Abstract/symbolic
};

// All Game Themes
export const THEMES: Record<ThemeId, Theme> = {
    // 🐾 ANIMALS & NATURE - Progressive Difficulty (L1→L5)
    animals: {
        id: 'animals',
        name: 'Animals',
        bg: '/images/level1_nature_bg.png',
        icon: 'animals/dog',
        color: 'emerald',
        questions: [
            // Level 1: Obvious Recognition - Different categories (animal vs plants)
            {
                word: "Dog",
                correct: "animals/dog",
                options: ["animals/dog", "animals/tree", "animals/flower"]
            },
            // Level 2: Same Category - All animals, different species
            {
                word: "Cat",
                correct: "animals/cat",
                options: ["animals/cat", "animals/dog", "animals/bird"]
            },
            // Level 3: Visually Similar - All flying insects with wings
            {
                word: "Butterfly",
                correct: "animals/butterfly",
                options: ["animals/butterfly", "animals/bee", "animals/dragonfly"]
            },
            // Level 4: Functional - Same animals, different roles
            {
                word: "Guard Dog",
                correct: "animals/guard_dog",
                options: ["animals/guard_dog", "animals/pet_dog", "animals/working_horse"]
            },
            // Level 5: Abstract/Symbolic - Seasonal behavioral concept
            {
                word: "Hibernating Bear",
                correct: "animals/hibernating_bear",
                options: ["animals/hibernating_bear", "animals/sleeping_cat", "animals/winter_coat"]
            }
        ]
    },

    // 🍎 FOOD - Progressive Difficulty (L1→L5)
    food: {
        id: 'food',
        name: 'Food',
        bg: '/images/level2_food_bg.png',
        icon: 'food/apple',
        color: 'amber',
        questions: [
            // Level 1: Obvious Recognition - Different food categories (fruit vs meal vs vegetable)
            {
                word: "Apple",
                correct: "food/apple",
                options: ["food/apple", "food/sandwich", "food/carrot"]
            },
            // Level 2: Same Category - All sweet/dessert items
            {
                word: "Donut",
                correct: "food/donut",
                options: ["food/donut", "food/cupcake", "food/muffin"]
            },
            // Level 3: Visually Similar - All orange/round fruits
            {
                word: "Orange",
                correct: "food/orange",
                options: ["food/orange", "food/apple", "food/donut"]
            },
            // Level 4: Functional - Meal types (breakfast vs lunch)
            {
                word: "Breakfast Cereal",
                correct: "food/breakfast_cereal",
                options: ["food/breakfast_cereal", "food/sandwich", "food/dinner_plate"]
            },
            // Level 5: Abstract/Symbolic - Nutrition concept (healthy vs treat)
            {
                word: "Banana",
                correct: "food/banana",
                options: ["food/banana", "food/bread", "food/egg"]
            }
        ]
    },

    // 🚀 SPACE - Progressive Difficulty (L1→L5)
    space: {
        id: 'space',
        name: 'Space',
        bg: '/images/level3_space_bg.png',
        icon: 'space/rocket',
        color: 'purple',
        questions: [
            // Level 1: Obvious Recognition - Celestial vs Vehicle
            {
                word: "Sun",
                correct: "space/sun",
                options: ["space/sun", "space/rocket", "space/satellite"]
            },
            // Level 2: Same Category - Both celestial bodies, different types
            {
                word: "Earth",
                correct: "space/earth",
                options: ["space/earth", "space/moon", "space/mars"]
            },
            // Level 3: Visually Similar - Both planets, similar round appearance
            {
                word: "Mars",
                correct: "space/mars",
                options: ["space/mars", "space/jupiter", "space/saturn"]
            },
            // Level 4: Functional - Both man-made space objects, different purposes
            {
                word: "Rocket",
                correct: "space/rocket",
                options: ["space/rocket", "space/satellite", "space/astronaut"]
            },
            // Level 5: Abstract/Symbolic - Light/movement in space concept
            {
                word: "Star",
                correct: "space/star",
                options: ["space/star", "space/comet", "space/sun"]
            }
        ]
    },

    // 💻 TECH - Progressive Difficulty (L1→L5)
    tech: {
        id: 'tech',
        name: 'Tech',
        bg: '/images/level4_tech_bg.png',
        icon: 'tech/laptop',
        color: 'blue',
        questions: [
            // Level 1: Obvious Recognition - Computer vs Gaming device
            {
                word: "Laptop",
                correct: "tech/laptop",
                options: ["tech/laptop", "tech/game_controller", "tech/camera"]
            },
            // Level 2: Same Category - Both computers, different forms
            {
                word: "Desktop Monitor",
                correct: "tech/desktop_monitor",
                options: ["tech/desktop_monitor", "tech/laptop", "tech/tablet"]
            },
            // Level 3: Visually Similar - Both mobile devices with screens
            {
                word: "Phone",
                correct: "tech/phone",
                options: ["tech/phone", "tech/tablet", "tech/smartwatch"]
            },
            // Level 4: Functional - Both input devices, different functions
            {
                word: "Keyboard",
                correct: "tech/keyboard",
                options: ["tech/keyboard", "tech/mouse", "tech/game_controller"]
            },
            // Level 5: Abstract/Symbolic - Connectivity/storage concepts
            {
                word: "WiFi Router",
                correct: "tech/wifi_router",
                options: ["tech/wifi_router", "tech/usb_drive", "tech/headphones"]
            }
        ]
    },

    // ⚽ SPORTS - Progressive Difficulty (L1→L5)
    sports: {
        id: 'sports',
        name: 'Sports',
        bg: '/images/level5_sports_bg.png',
        icon: 'sports/basketball',
        color: 'orange',
        questions: [
            // Level 1: Obvious Recognition - Ball vs Equipment
            {
                word: "Basketball",
                correct: "sports/basketball",
                options: ["sports/basketball", "sports/swimming_goggles", "sports/whistle"]
            },
            // Level 2: Same Category - All balls, different sports
            {
                word: "Football",
                correct: "sports/football",
                options: ["sports/football", "sports/basketball", "sports/volleyball"]
            },
            // Level 3: Visually Similar - Both round balls
            {
                word: "Volleyball",
                correct: "sports/volleyball",
                options: ["sports/volleyball", "sports/football", "sports/baseball"]
            },
            // Level 4: Functional - Both equipment for different activities
            {
                word: "Running Shoes",
                correct: "sports/running_shoes",
                options: ["sports/running_shoes", "sports/swimming_goggles", "sports/tennis_racket"]
            },
            // Level 5: Abstract/Symbolic - Achievement/awards concept
            {
                word: "Trophy",
                correct: "sports/trophy",
                options: ["sports/trophy", "sports/medal", "sports/dumbbell"]
            }
        ]
    },

    // 😊 EMOTIONS - Progressive Difficulty (L1→L5)
    emotions: {
        id: 'emotions',
        name: 'Emotions',
        bg: '/images/start_bg.png',
        icon: 'emotions/happy',
        color: 'pink',
        questions: [
            // Level 1: Obvious Recognition - Very different emotions
            {
                word: "Happy",
                correct: "emotions/happy",
                options: ["emotions/happy", "emotions/sad", "emotions/sleepy"]
            },
            // Level 2: Same Category - All emotions, clearly different
            {
                word: "Angry",
                correct: "emotions/angry",
                options: ["emotions/angry", "emotions/happy", "emotions/surprised"]
            },
            // Level 3: Visually Similar - Similar expressions
            {
                word: "Excited",
                correct: "emotions/excited",
                options: ["emotions/excited", "emotions/happy", "emotions/surprised"]
            },
            // Level 4: Functional - Similar emotional states
            {
                word: "Scared",
                correct: "emotions/scared",
                options: ["emotions/scared", "emotions/surprised", "emotions/confused"]
            },
            // Level 5: Abstract/Symbolic - Complex emotions
            {
                word: "Sleepy",
                correct: "emotions/sleepy",
                options: ["emotions/sleepy", "emotions/silly", "emotions/love"]
            }
        ]
    },

    // 🌿 NATURE - Progressive Difficulty (L1→L5)
    nature: {
        id: 'nature',
        name: 'Nature',
        bg: '/images/level1_nature_bg.png',
        icon: 'nature/tree',
        color: 'lime',
        questions: [
            // Level 1: Obvious Recognition - Different sizes (big tree vs small flower)
            {
                word: "Tree",
                correct: "nature/tree",
                options: ["nature/tree", "nature/flower", "nature/sun"]
            },
            // Level 2: Same Category - All plants
            {
                word: "Flower",
                correct: "nature/flower",
                options: ["nature/flower", "nature/tree", "nature/butterfly"]
            },
            // Level 3: Visually Similar - All flying insects
            {
                word: "Bee",
                correct: "nature/bee",
                options: ["nature/bee", "nature/butterfly", "nature/dragonfly"]
            },
            // Level 4: Functional - Different creatures in nature
            {
                word: "Bird",
                correct: "nature/bird",
                options: ["nature/bird", "nature/butterfly", "nature/bee"]
            },
            // Level 5: Abstract/Symbolic - Light/warmth concept
            {
                word: "Sun",
                correct: "nature/sun",
                options: ["nature/sun", "nature/flower", "nature/butterfly"]
            }
        ]
    }
};
