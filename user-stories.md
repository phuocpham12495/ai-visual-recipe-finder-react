## [User] Upload an image containing ingredients from my fridge
**Benefit:** So the application can identify the ingredients and suggest recipes

**Acceptance Criteria:**
- The user can select an image file from their device via a dedicated upload interface.
- The application displays a loading indicator while processing the image.
- The application successfully sends the image to the backend for processing.

---

## [User] View the list of ingredients identified from my uploaded image
**Benefit:** To confirm what the AI has recognized and understand the basis for recipe suggestions

**Acceptance Criteria:**
- After uploading an image, a clear list of identified ingredients is displayed on the screen.
- Each identified ingredient is presented in a readable format.
- The application provides feedback (e.g., 'No clear ingredients found, please try another image') if identification is unsuccessful or incomplete.

---

## [User] View a list of recipes suggested based on the identified ingredients
**Benefit:** To discover new dishes I can make with the ingredients I have

**Acceptance Criteria:**
- A list of recipe cards is displayed, each showing the recipe name and a relevant image.
- Suggested recipes are relevant to the identified ingredients, prioritizing recipes that use most or all of them.
- If no recipes match the identified ingredients, a message 'No recipes found with these ingredients' is displayed.

---

## [User] Select a suggested recipe to view its full details
**Benefit:** To get the step-by-step instructions and required quantities to cook the dish

**Acceptance Criteria:**
- Clicking on a recipe card navigates the user to a dedicated recipe detail page.
- The recipe detail page displays the recipe name, a description, a list of ingredients with quantities, and clear cooking instructions.
- The recipe detail page includes an appealing image of the final dish.