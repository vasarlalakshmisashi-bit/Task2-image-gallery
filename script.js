function addImage() {
  const input = document.getElementById("imageInput");
  const imageUrl = input.value.trim();

  // validation
  if (imageUrl === "") {
    alert("Please enter an image URL");
    return;
  }

  const gallery = document.getElementById("gallery");

  // create box
  const box = document.createElement("div");
  box.className = "image-box";

  // create image
  const img = document.createElement("img");
  img.src = imageUrl;

  // create delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "X";
  deleteBtn.className = "delete-btn";

  deleteBtn.onclick = function () {
    box.remove();
  };

  // append elements
  box.appendChild(img);
  box.appendChild(deleteBtn);
  gallery.appendChild(box);

  // clear input
  input.value = "";
}