// Εμφάνιση μηνύματος όταν ο χρήστης πατήσει το κουμπί
function showMessage() {
    alert("Καλωσήρθατε στο Χρυσό Μελίσσιο Μέλι!");
    console.log("Το κουμπί 'Μάθετε περισσότερα' πατήθηκε με επιτυχία.");
}

// Απλός έλεγχος της φόρμας επικοινωνίας
function validateForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    if (name === "" || email === "" || message === "") {
        alert("Παρακαλώ συμπληρώστε όλα τα πεδία της φόρμας.");
        console.log("Η φόρμα δεν στάλθηκε γιατί υπάρχουν κενά πεδία.");
        return false;
    }

    alert("Το μήνυμά σας στάλθηκε με επιτυχία!");
    console.log("Η φόρμα επικοινωνίας στάλθηκε με επιτυχία.");
    return true;
}
