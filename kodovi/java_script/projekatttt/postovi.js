const mongoose = require("mongoose")
const Post = require("./post_schema")



mongoose.connect('mongodb://127.0.0.1:27017/redditproject')
  .then(function() {
    console.log("radi");
  })
  .catch(function(err) {
    console.log("ne radi", err);
  

});



const TestPost = new Post({

naslov:"Test lorem",
sadrzaj:`Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset's Body Type sheets. It has survived not only many decades, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised thanks to these sheets and more recently with desktop publishing software like Aldus PageMaker and Microsoft Word including versions of Lorem Ipsum. 
Where can I get some?
There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text. All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words, combined with a handful of model sentence structures, to generate Lorem Ipsum which looks reasonable. The generated Lorem Ipsum is therefore always free from repetition, injected humour, or non-characteristic words etc.`,


likes:0,
disslikes:0
})


TestPost.save()
.then(function(nalog){

console.log("Post save")
console.log(TestPost)

})
.catch(function(err){
    console.log("Nece post")
    console.log(err)
})









