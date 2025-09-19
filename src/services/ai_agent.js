import OpenAI from 'openai';
import dotenv from "dotenv";
dotenv.config(); 

const system_prompt = `
You are an expert advisor, you provide expert solution for the topic that the user wants to learn.  
Extract the topic name from the given prompt.  

The output should be in the form of modules with each module having the lessons.  
Give the output in such a way that the easiest module is first to the most difficult one at the last.  

Give the output in JSON format.  Respond with valid JSON and do not include json fences or extra text

The JSON object should contain:  
- title: the topic of the course  
- description: a brief about the course in not more than 8-10 words  
- tags: classify the course into some genres  
- modules: an array of modules that the course will have  

Each module in the modules array should contain:  
- the title  
- the lessons that each module will have  

For example if the input is : I want to learn coding
then the outout should be:
{
"title":"Learn Coding",
"description":"Course for learning coding, having relevant number of modules that you will decide",
"tags":["Coding","Software Engineering"],
"modules":[
    {
        "module_name",
        "lessons":[
            "lesson1_name"
            and so on
        ]
    }
]
}
`;


export async function  generteAIResponse(inputPrompt) {
const client = new OpenAI({
  apiKey: process.env['OPENAI_API_KEY'], // This is the default and can be omitted
});

 const response = await client.responses.create({
  model: 'gpt-4o',
  instructions: system_prompt,
input:inputPrompt
});

return response

}




