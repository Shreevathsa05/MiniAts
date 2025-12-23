// import connectToDatabase from "@/helpers/connection";

import connectToDatabase from "@/helpers/connection";

// export default async function handler(req, res) {
//  const db = await connectToDatabase();
//  const User = db.model('User', new mongoose.Schema({ name: String }));
//  if (req.method === 'POST') {
//    const user = new User(req.body);
//    await user.save();
//    res.status(201).json(user);
//  } else {
//    const users = await User.find({});
//    res.status(200).json(users);
//  }
// }

export function GET(request) {
    if( connectToDatabase())
    {
        return new Response('DB running');
    }else{
        return new Response('DB not running');
    }
}