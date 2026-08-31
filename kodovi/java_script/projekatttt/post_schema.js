const mongoose = require("mongoose")


const schemaPost = new mongoose.Schema({


naslov:{

type:String,
unique:true

},

sadrzaj:{
unique:true,
type:String
},

likes:{

type:Number

},

disslikes:{

type:Number

}
})


const Post = mongoose.model("Post",schemaPost)

module.exports = Post


