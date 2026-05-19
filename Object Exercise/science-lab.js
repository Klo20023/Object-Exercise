/* Task 1: Compile Participant Details with Shorthand Property Names */
// TODO: Construct an object named `participant` with properties for `name`, `age`, and `studyField`. Utilize shorthand property names to simplify your code.
let name = 'Tony Stark'
let age = 55
let studyField = 'Physics and Engineering'
const participant = { name, age, studyField }
console.log(participant)

/* Task 2: Implement a Shorthand Function for Participant Info */
// TODO: Copy the `participant` object by adding a shorthand method named `displayInfo` that prints the participant's details using `this` and a template string.

participantCopy = {...participant,
    displayInfo(){
        this.participant
    }
}

console.log(participantCopy)

/* Task 3: Implement a Same Shorthand Arrow Function for Participant Info */
// TODO: Echo the above task with an arrow function. Observe the behavior of `this` and explain your findings.
/*
 * Observations:
 * TODO: Explain here.
 */

// participantCopyTwo = {...participant,
//     () => this.participant 
// }

// arrow functions do not work because it expects a property, and gives out the error "Property assignment expected."


/* Task 4: Using Computed Property Names */
// TODO: Implement a function named `updateParticipantInfo` that takes a property name and value as arguments alongside an object and returns a new object with that property dynamically set.

function updateParticipantInfo (name, value) {
    const newParticipant = {...participant}
    newParticipant[name] = value
    return newParticipant
}
