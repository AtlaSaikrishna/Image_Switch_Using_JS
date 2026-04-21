let flag = true;

function switchImage() {
    let img = document.getElementById("image");
    
    if (flag) {
        img.src = "https://wallup.net/wp-content/uploads/2016/01/186050-lion-animals.jpg"
        flag = false;
    } else {
        img.src = "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/bc8a3e51-68fd-4e99-89c6-1857948d8544/dgvezuk-4e198d96-2325-4769-a825-16a1bcbe5752.png/v1/fill/w_1280,h_718,q_80,strp/majestic_lion_by_inkimagine_dgvezuk-fullview.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9NzE4IiwicGF0aCI6IlwvZlwvYmM4YTNlNTEtNjhmZC00ZTk5LTg5YzYtMTg1Nzk0OGQ4NTQ0XC9kZ3ZlenVrLTRlMTk4ZDk2LTIzMjUtNDc2OS1hODI1LTE2YTFiY2JlNTc1Mi5wbmciLCJ3aWR0aCI6Ijw9MTI4MCJ9XV0sImF1ZCI6WyJ1cm46c2VydmljZTppbWFnZS5vcGVyYXRpb25zIl19.3pdj20kNdyPt9NmPutMCRGVMYS6gfZ5-cV9hKmNPbnE"
        flag = true;
    }
}