# CookRush

A personal app that removes the daily "what do I cook?" decision. It picks a recipe for each meal and notifies the user with the ingredients to gather.

## Language

**Recipe**:
A cooking procedure with an ingredient list, scraped from an outside site or added by hand.
_Avoid_: Food, dish

**Catalog**:
The shared set of Recipes every user can search and Favorite. Only scrapers and admins change it.
_Avoid_: Library, recipe book

**Favorite**:
A Recipe a user has marked as eligible for Picks, for specific Meal types. The Meal types start as the Recipe's default Meal types and the user can change them.
_Avoid_: Bookmark, saved meal

**Default meal types**:
The Meal types a Recipe carries from the start, guessed from its source or set by an admin. They seed a Favorite and never limit it.
_Avoid_: Tags, categories

**Meal type**:
The part of the day a Recipe is cooked for: breakfast, lunch or dinner.
_Avoid_: Meal (alone), slot

**Pick**:
The Recipe chosen from the user's Favorites for one Meal type on one date.
_Avoid_: Suggestion, decision, plan entry

**Digest**:
The single daily message a user receives at their chosen time, listing that day's Picks for all Meal types and the combined ingredients.
_Avoid_: Alarm, reminder, alert

**Non-repeat window**:
The number of days before a Recipe may be Picked again for the same user.
_Avoid_: Cooldown
