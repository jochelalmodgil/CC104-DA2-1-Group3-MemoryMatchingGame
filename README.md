## CC104 – DATA STRUCTURES AND ALGORITHMS

# CHRISTMAS-THEMED MEMORY MATCHING GAME

## PROJECT DOCUMENTATION


## Submitted by

Almodgil, Jochel Ane Marie R.

Calimlim, Marlon Josh A.

Nicomedez, Jasmine D.

Orani, Donaliza A.

## BSIT DA 2-1

## Submitted to: Jackson S. Soriano, MIT

<br>


## I. Introduction

## 1.1 Project Overview

The Christmas Memory Matching Game is a browser-based card game in which players reveal

two cards at a time and attempt to find all six matching pairs. The game consists of twelve (12) cards

arranged in a 3-by-4 grid layout and offers both Easy Mode and Hard Mode for different levels of

difficulty. Matching cards remain visible on the board, while non-matching cards are hidden again after a

short delay, giving players time to memorize their positions.

The project demonstrates the application of basic data structures and algorithms in an interactive

environment. Arrays are used to store card data, while the Fisher-Yates Shuffle algorithm randomizes card

positions at the start of the game and whenever the game is restarted. Several functions are implemented to

manage card matching, reset the game state, and track player progress. To improve user experience and

maintain the Christmas theme, the game also incorporates background music, sound effects, victory

animations, and visual effects such as falling snowflakes upon game completion.

## 1.2 Project Objectives

- Develop an interactive memory matching game containing twelve (12) cards and six (6) matching pairs.

- Apply arrays to store and manage card information efficiently.

- Implement the Fisher-Yates Shuffle algorithm to randomize card positions at the beginning of the game and during restart.

- Utilize comparison logic to identify matching and non-matching card pairs.

- Monitor the player's attempts and the number of successfully matched pairs.

- Create a simple and user-friendly interface that can operate locally in a web browser without requiring an internet connection.

- Enhance players' memory retention and concentration skills through gameplay.

- Integrate audio and visual effects to provide a more engaging gaming experience.


## II. Project Design and Development

## 2.1 Game Features and Rules

- The game offers two difficulty levels: Easy Mode and Hard Mode.

- Sample matched pairs are displayed during mode selection to help players understand the objective of the game.

- The game consists of twelve face-down cards arranged in a grid layout.

- Players may reveal only two cards during each turn.

- If the selected cards match, they remain visible and the matched-pair counter increases.

- If the selected cards do not match, they automatically return to their hidden state after a short delay.

- Players are prevented from selecting a third card while unmatched cards are waiting to be hidden.

- Already matched cards cannot be selected again.

- The same card cannot be selected twice during a single turn.

- The Attempts counter increases whenever the second card of a turn is selected.

- A congratulatory screen is displayed after all six pairs have been successfully matched.

- A Play Again button allows players to immediately start another game after winning.

- The Restart Game button resets all counters, reshuffles the cards, and starts a new game session.

- Sound effects are played when selecting cards, finding correct matches, making incorrect matches, and completing the game.

- Background music can be turned on or off through the music toggle button.

- Falling snowflake animations appear after completing the game to enhance the Christmas-themed experience.


## 2.2 Technologies Used

The Christmas Memory Match game was developed using the following technologies:

- **HTML5** – Used to create the structure and content of the game, including the game title, mode selection, game board, score display, restart button, victory screen, and audio elements.

- **CSS3** – Used to design the appearance of the game, including colors, layouts, card animations, transitions, falling snow effects, and responsive styling for smaller screens.

- **JavaScript** – Used to implement the main game functionality, such as shuffling cards, handling card clicks, checking matches, counting attempts and matches, restarting the game, and detecting when the player wins.

- **jQuery 3.7.1** – Used to simplify event handling, DOM manipulation, and updating game elements dynamically.

- **Bootstrap 5.3.3** – Used through its CSS framework to support the layout and styling of the game.

- **HTML Audio and JavaScript Audio API** – Used to play background music and sound effects, including card click, correct match, wrong match, and victory sounds.

## 2.3 Data Structures Used

The game uses different data structures to organize and manage its information during

gameplay.

- **Arrays** – Used to store the cards for Easy Mode and Hard Mode. Each mode contains 12 cards representing six matching pairs. Arrays are also used to store and shuffle the cards before displaying them on the game board.


- **Objects** – Each card is represented by an object containing its id, name, and content properties. These properties help identify the card and determine whether two selected cards match.

- **Variables** – Used to store and update important game information, such as the number of attempts, matches, selected game mode, and currently selected cards.

- **Boolean Values** – Used through variables such as lockBoard and playWrongAfterClick to control game actions, prevent unwanted card selections, and manage sound effects.

- **DOM Elements** – HTML elements are accessed and updated using JavaScript and jQuery to display the cards, counters, selected mode, and victory screen.

## 2.4 Algorithms and Game Logic

The game uses different algorithms and logical processes to make the memory

matching activity work properly.

- 1. **Fisher-Yates Shuffle Algorithm** – Used to randomly arrange the cards before displaying them on the game board. It swaps card positions to create a different arrangement each time the game starts.

- 2. **Dynamic Card Rendering** – The renderBoard() function uses forEach() to go through the shuffled card array and dynamically create the card elements displayed on the game board.

- 3. **Card Selection Logic** – When a player clicks a card, the game checks whether the board is locked or whether the selected card has already been flipped or matched. If the selection is valid, the card is revealed.


- 4. **Card Matching Algorithm** – The checkForMatch() function compares the names of the two selected cards using the equality operator (===). If their names are equal, the cards are considered a match. Otherwise, the cards are flipped back after a short delay.

- 5. **Game Progress Tracking** – The game updates the attempts and matches counters whenever the player selects two cards. The number of successful matches is tracked until all six pairs are completed.

- 6. **Board Locking Mechanism** – The lockBoard variable prevents players from selecting additional cards while the game is processing a pair of unmatched cards.

- 7. **Win Detection** – The checkWin() function checks whether the player has successfully matched all six pairs. Once the condition matches === 6 is satisfied, the victory sound effects and falling snow animation are activated, and the victory screen appears.

- 8. **Restart and Play Again Logic** – The restart function resets the game variables, counters, selected cards, and game display. The Play Again button triggers the restart function so the player can start a new game.

## 2.5 Key Functions

| Function | Description |
| --- | --- |
| **shuffle(array)** | Randomizes the order of cards using the Fisher-Yates Shuffle algorithm. |
| **renderBoard()** | Generates and displays the shuffled cards on the game board. |
| **checkForMatch()** | Compares the two selected cards to determine whether they form a matching pair. |
| **disableCards()** | Marks matched cards as completed and updates the match counter. |
| **playVictorySound()** | Plays the victory audio effects when the game is completed. |
| **playWrongMatchSound()** | Plays a sound effect when the selected cards do not match. |
| **playCorrectMatchSound()** | Plays a sound effect when a matching pair is found. |
| **playCardClickSound()** | Plays a sound effect whenever a card is selected. |
| **stopVictorySound()** | Stops and resets the victory sound effects. |
| **checkWin()** | Determines whether all pairs have been matched and displays the victory screen. |
| **unflipCards()** | Returns unmatched cards to their hidden state after a short delay. |
| **resetBoardState()** | Resets temporary card selections and unlocks the board for the next turn. |


## III. User Guide

## 3. 1 How to Play

This section explains the basic instructions and rules for playing Christmas Memory

Match. The goal is to find all matching pairs of cards by remembering their images and

positions.

- 1. Select a Game Mode. Choose between Easy Mode and Hard Mode.

- 2. Control the Background Music. Use the music toggle button to turn the background music on or off according to your preference.

- 3. Flip the Cards. Click on any two cards to reveal their images.

- 4. Find Matching Pairs. If the two cards have the same image, they will remain face up.

- 5. Check Non-Matching Cards. If the cards do not match, they will be turned face down again.

- 6. Remember the Card Positions. Pay attention to the images and their locations to help you find the remaining pairs.

- 7. Continue Matching. Repeat the process until all pairs have been successfully matched.

- 8. Win the Game. Once all matching pairs are found, the victory screen will appear to indicate that the player has completed the game.


## 3.2 How to Run the Project

This section provides the steps for obtaining and running the Christmas Memory

Match project using GitHub and a web browser.

- 1. Open the GitHub Repository. Visit the Christmas Memory Match project repository on GitHub.

- 2. Clone the Repository. Click the green Code button, copy the repository URL, and use Git to clone the project to your local computer.

- 3. Open the Project Folder. Locate the cloned project folder on your computer.

- 4. Locate the Main HTML File. Find the index.html file inside the project folder. This serves as the main entry point of the game.

- 5. Open the HTML File. Double-click index.html or right-click it and select a web browser to open the file.

- 6. Wait for the Game to Load. The Christmas Memory Match main screen will appear in the browser.

- 7. Start Playing. Select a game mode to begin playing.


## IV. Testing and Documentation

## 4.1 Testing and Results

This section presents the testing conducted on the Christmas Memory Match game to

verify that its features and functions work properly. Each feature was tested to ensure that the

game responds correctly to the player's actions.

| Test Case | Expected Result | Result |
| --- | --- | --- |
| **Opening the Game** | The main game screen should display properly in the browser. | Passed |
| **Selecting Easy Mode** | The Easy Mode game board should appear. | Passed |
| **Selecting Hard Mode** | The Hard Mode game board should appear. | Passed |
| **Matching Cards** | Matching cards should remain face up. | Passed |
| **Non-Matching Cards** | Non-matching cards should be turned face down again. | Passed |
| **Attempts and Matches Counter** | The counters should update based on the player’s moves and successful matches. | Passed |
| **Music Toggle** | The background music should turn on and off when the toggle is clicked. | Passed |
| **Restart Button** | The game progress should reset, and the player should return to the mode selection screen. | Passed |
| **Victory Screen** | The victory screen should appear after all card pairs are successfully matched. | Passed |


## 4.2 Screenshots

This section presents the screenshots of the Christmas Memory Match game, showing

its main screen, available game modes, matching gameplay, and victory screens for both Easy

and Hard Modes.

*Figure 1. Main Menu Screen*

<img width="800" alt="Figure 1" src="https://github.com/user-attachments/assets/e0c1bab4-6017-4463-a39f-da451a33659d" />

<br>

*Figure 2. Easy Mode Game Screen*

<img width="800"  alt="Figure 2" src="https://github.com/user-attachments/assets/e0084c83-51c7-4a22-ba90-d77b2d3c7c80" />

<br>

*Figure 3. Hard Mode Game Screen*

<img width="800" alt="Figure 3" src="https://github.com/user-attachments/assets/652e0e6d-d29f-4f0a-b434-160946bd805a" />

<br>

*Figure 4. Easy Mode – Matching Pair*

<img width="800" alt="Figure 4" src="https://github.com/user-attachments/assets/7b12ef14-8f3c-4ce6-8280-1fb36ffaee33" />

<br>

*Figure 5. Hard Mode – Matching Pair*

<img width="800" alt="Figure 5" src="https://github.com/user-attachments/assets/11396359-5f2f-4922-8d05-a4772283cb18" />

<br>

*Figure 6. Easy Mode – Victory Screen*

<img width="800" alt="Figure 6" src="https://github.com/user-attachments/assets/4302f80d-2e8c-4079-bcc5-08b36c10fa17" />

<br>

*Figure 7. Hard Mode – Victory Screen*

<img width="800" alt="Figure 7" src="https://github.com/user-attachments/assets/38b3acc0-d86f-4509-853d-7acfd0ba4445" />

<br>

## V. Project Management

## 5.1 Group Members and Contributions

- 1. **Almodgil, Jochel Ane Marie R.**

- Add initial memory game UI and layout

- Improve restart button UI

- Update background music toggle design

- 2. **Calimlim, Marlon Josh A.**

- Local save

- Card events commit: 1

- Git card events commit: 2

- Card events commit: 3

- Card events flip

- Center align cards

- Center align cards success

- Add preview images for easy and hard mode cards

- Adjust hard mode unflip delay in unflipCrads()

- 3. **Nicomedez, Jasmine D.**

- Implement victory screen and win condition

- Add game sound effects

- 4. **Orani, Donaliza A.**

- Added restart functionality and updated card graphics

- Added snowfall effect for winning

- Added new images

- Added level 2

- Replaced level 1 and 2 with Easy/Hard mode


## 5.2 Project Repository and File Organization

This section presents the GitHub repository where the Christmas Memory Match

project is stored, along with the organization of its files and folders. The project uses separate

files for its structure, design, game logic, and other resources to keep the code organized and

manageable.

Project Repository: https://github.com/jochelalmodgil/CC104-DA2-1-Group3- [URL 🔗](https://github.com/jochelalmodgil/CC104-DA2-1-Group3-MemoryMatchingGame)

[MemoryMatchingGame](https://github.com/jochelalmodgil/CC104-DA2-1-Group3-MemoryMatchingGame)

The project is hosted on GitHub, which allows the group members to access, manage,

and collaborate on the project's files and updates.

The project is organized into the following files and folders:

- **index.html** – Contains the main structure and layout of the game.

- **css/** – Contains the stylesheet used to design and format the game's appearance.

- **style.css** – Defines the colors, layout, buttons, cards, and other visual elements.

- **js/** – Contains the JavaScript files responsible for the game's functionality.

- **game.js** – Handles the game logic, card matching, player progress, and interactive features.

- **assets/** – Stores the visual resources used in the game.

- **images/** – Contains the images used for the matching cards and other visual elements.

- **sounds/** – Contains the sound effects used in the game.

- **assets/audio/** – Contains the background music played during the game.


## VI. Conclusion

The Christmas Memory Matching Game successfully applied basic data structures and algorithms in an

interactive application. By using arrays, card-matching logic, and the Fisher-Yates Shuffle algorithm, the

project achieved its goal of creating a functional and engaging memory game while providing practical

experience in web development.
