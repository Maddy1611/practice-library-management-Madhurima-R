/* Tasks 1
Step 1: Create a Base Class
○ Define a class LibraryItem to represent shared properties
(title, id, isAvailable) and methods (e.g., checkOut() and
returnItem()).*/

class LibraryItem { // Class is defined
    constructor(title, id, isAvailable = true) {
        this.title = title;
        this.id = id;
        this.isAvailable = isAvailable;
    }

    checkOut(){ // Checkout and Return Item methods added
      if (this.isAvailable) {
        this.isAvailable = true
    return (`${this.title} is available for checkout.`)
    }else{
      return (`${this.title} has been checked out.`);
    }
}
    returnItem(){
       if (this.isAvailable) {
        this.isAvailable = true;
    return (`${this.title} has been returned`)
       }else{
return(`${this.title} has not been returned`)
       }
}
}

/*2. Step 2: Extend the Base Class
○ Create child classes Book, DVD, and Magazine that inherit from
LibraryItem.
○ Add unique properties and methods for each child class:
■ Book: Add properties like author and genre.
■ DVD: Add properties like director and duration.
■ Magazine: Add properties like issueNumber and publisher.
*/

class Book extends LibraryItem {
    constructor(title, id, isAvailable, author, genre, pages = 0){
    super (title, id, isAvailable);
this.author = author;
this.genre = genre;
this.pages = pages;
}
displayBookInfo(){
    return(`${this.title} is a ${this.genre} book, written by ${this.author} and has ${this.pages} pages.`)
}
}

class Dvd extends LibraryItem {
    constructor(title, id, isAvailable, director, duration){
    super(title, id, isAvailable);
    this.director = director;
    this.duration = duration
}
displayDvdInfo(){
    return(`${this.title} is directed by ${this.director} and is ${this.duration} minutes long`)
}
}

class Magazine extends LibraryItem {
    constructor(title, id, isAvailable, issueNumber, publisher){
        super(title, id, isAvailable);
        this.issueNumber = issueNumber
        this.publisher = publisher
    }
    displayMagazineInfo(){
        return(`${this.title} is published by ${this.publisher}`)
    }
}

/*Step 3: Instantiate Objects
○ Create instances of each class and test the shared and unique
methods.*/

let fahrenheit451 = new Book("Fahrenheit 451","123456",false,"Ray Bradbury", "Horror", 362);
let theHobbit = new Book("The Hobbit", "123457", true, "J.R.R.Tolkien", "fantasy", 300);
let theLightningThief = new Dvd("The Lightning Thief", "456789", true, "Steven Spielberg", "119");
let rollingStone = new Magazine("Rolling Stone Magazine", "147852", false, "98", "Penske Media Corp.");


/*Step 4: Test the Inheritance
○ Use inherited methods like checkOut() and returnItem() to
manage the availability of items.
○ Test accessing and displaying unique properties of each child
class.*/

console.log(fahrenheit451.checkOut());
console.log(fahrenheit451.returnItem());
console.log(fahrenheit451.displayBookInfo());
console.log(theHobbit.checkOut());
console.log(theHobbit.returnItem());
console.log(theHobbit.displayBookInfo());
console.log(theLightningThief.displayDvdInfo());
console.log(theLightningThief.checkOut());
console.log(theLightningThief.returnItem());
console.log(rollingStone.checkOut());
console.log(rollingStone.returnItem());
console.log(rollingStone.displayMagazineInfo());