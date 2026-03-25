## [TC_US1_001] Verify image file selection via upload interface
**Preconditions:** User is on the image upload page.

**Steps:**
1. Click on the 'Upload Image' or similar button/area.
2. Select a valid image file (e.g., JPG, PNG) from the device file system dialog.

**Expected Result:** The selected image file name is displayed or visually indicated as ready for upload. The upload process initiates (or a 'submit' button becomes active).

---

## [TC_US1_002] Verify loading indicator display during image processing
**Preconditions:** User has selected a valid image file.

**Steps:**
1. Click the 'Upload' or 'Submit' button.
2. Observe the UI while the image is being processed by the backend.

**Expected Result:** A loading indicator (e.g., spinner, progress bar, 'Processing...' message) is displayed on the screen.

---

## [TC_US1_003] Verify successful image transmission to backend
**Preconditions:** User has selected a valid image file and clicked upload.

**Steps:**
1. Click the 'Upload' or 'Submit' button.
2. Monitor network requests (e.g., using browser developer tools).
3. Verify the application receives a successful response from the backend image processing API.

**Expected Result:** The application sends the image file to the backend via an API call, and a 2xx HTTP status code (e.g., 200 OK) is received, indicating successful transmission and initial backend acknowledgment.

---

## [TC_US1_004] Verify handling of unsupported image file types
**Preconditions:** User is on the image upload page.

**Steps:**
1. Click on the 'Upload Image' button.
2. Select an unsupported file type (e.g., .txt, .pdf, .gif) from the device file system dialog.

**Expected Result:** An error message is displayed indicating that the selected file type is not supported. The image is not sent to the backend.

---

## [TC_US1_005] Verify handling of excessively large image files
**Preconditions:** User is on the image upload page.

**Steps:**
1. Click on the 'Upload Image' button.
2. Select an image file that exceeds the maximum allowed file size (e.g., 20MB+ if limit is 5MB).

**Expected Result:** An error message is displayed indicating that the file size is too large. The image is not sent to the backend.

---

## [TC_US2_001] Verify display of identified ingredients list
**Preconditions:** An image with clearly identifiable ingredients has been successfully uploaded and processed.

**Steps:**
1. Wait for the image processing to complete.

**Expected Result:** A clear list of identified ingredients (e.g., 'Carrots', 'Eggs', 'Milk') is displayed on the screen.

---

## [TC_US2_002] Verify identified ingredients are readable and well-formatted
**Preconditions:** An image with clearly identifiable ingredients has been successfully uploaded and processed, and the list is displayed.

**Steps:**
1. Examine the displayed list of ingredients.

**Expected Result:** Each identified ingredient is presented in a readable format (e.g., proper capitalization, no extraneous characters, singular/plural consistency if applicable).

---

## [TC_US2_003] Verify feedback for unsuccessful ingredient identification (no ingredients found)
**Preconditions:** User is on the image upload page.

**Steps:**
1. Upload an image that contains no food items or items that are not recognizable as ingredients (e.g., a picture of a wall, a blurry image, an empty fridge).

**Expected Result:** The application displays a message such as 'No clear ingredients found, please try another image' or similar informative feedback.

---

## [TC_US2_004] Verify feedback for partial ingredient identification
**Preconditions:** User is on the image upload page.

**Steps:**
1. Upload an image where only some ingredients are clearly identifiable, and others are not.

**Expected Result:** The application displays the list of successfully identified ingredients, and potentially a message indicating that some items could not be identified or suggesting to try a clearer image if the identification was very low confidence. (Or falls under TC_US2_003 if partial results aren't explicitly presented as such).

---

## [TC_US3_001] Verify display of recipe cards with name and image
**Preconditions:** An image with identifiable ingredients has been successfully processed, and ingredients are displayed.

**Steps:**
1. Observe the area where recipes are suggested.

**Expected Result:** A list of recipe cards is displayed, with each card showing the recipe name and a relevant image.

---

## [TC_US3_002] Verify suggested recipes are relevant to identified ingredients
**Preconditions:** An image with specific identifiable ingredients (e.g., 'chicken', 'broccoli') has been processed, and recipes are displayed.

**Steps:**
1. Review the suggested recipe names and descriptions (if available on card).

**Expected Result:** The suggested recipes are logically relevant to the identified ingredients, prioritizing recipes that utilize most or all of the identified ingredients.

---

## [TC_US3_003] Verify 'No recipes found' message when no matches
**Preconditions:** An image with identifiable, but niche or unusual, ingredients (for which no recipes exist in the database) has been processed.

**Steps:**
1. Wait for the recipe suggestion process to complete.

**Expected Result:** A message 'No recipes found with these ingredients' or similar is displayed.

---

## [TC_US4_001] Verify navigation to recipe detail page upon clicking card
**Preconditions:** A list of recipe cards is displayed.

**Steps:**
1. Click on any recipe card from the list of suggested recipes.

**Expected Result:** The user is navigated to a dedicated recipe detail page for the selected recipe.

---

## [TC_US4_002] Verify all recipe details are displayed on the detail page
**Preconditions:** User is on a recipe detail page.

**Steps:**
1. Examine the content of the recipe detail page.

**Expected Result:** The page displays the recipe name, a description, a clear list of ingredients with quantities, and step-by-step cooking instructions.

---

## [TC_US4_003] Verify appealing image of the final dish on detail page
**Preconditions:** User is on a recipe detail page.

**Steps:**
1. Observe the imagery on the recipe detail page.

**Expected Result:** An appealing and relevant image of the final cooked dish is prominently displayed on the recipe detail page.