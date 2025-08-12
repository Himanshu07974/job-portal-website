const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const ObjectId = Schema.Types.ObjectId;
const jobSchema = new Schema({
    title:{type:String ,required: true},
    description:{type:String,required: true},
    skill:{type:String,required: true},
    location:{type:String,required: true},
    salary:{type:String,required: true},
    postedBy:{type: Schema.Types.ObjectId, ref: 'User', required: true}
});
const jobModel = mongoose.model('Job',jobSchema);
module.exports=jobModel;