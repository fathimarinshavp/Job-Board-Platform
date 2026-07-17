import Job from './model/job.js'

export async function addJob(req,res) {
    try {
        const {title,company,category,location,description} = req.body
        if(!(title&&company&&category&&location&&description)){
            return res.status(400).json({msg:"Missing required fields"})
        }
        const newJob = await Job.create({
            title,
            company,
            category,
            location,
            description,
        })
        return res.status(201).json({
            msg:"Job added successfully",
            job:newJob,
        })
    } catch (error) {
        console.error(error);
        return res.status(500).json({msg:"Internal Server Error"})
    }
}

export async function getJob(req,res) {
    try {
        const jobs = await Job.find()
        return res.status(200).json(jobs)
    } catch (error) {
        console.error(error);
        return res.status(500).json({msg:"Internal Server Error"})
    }
}
