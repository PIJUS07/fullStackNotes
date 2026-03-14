function deleteNote(noteId) {
    if(confirm('Are you sure you want to delete this note?')) {
        fetch("/delete-note", {
            method: "POST",
            body: JSON.stringify({ noteId: noteId }),
            headers: {
                "Content-Type": "application/json"
            }
        }).then((_res) => {
            window.location.href = "/";
        }).catch((error) => {
            console.error('Error:', error);
            alert('Failed to delete note');
        });
    }
}