import {db} from "./connection.ts"
import {users, habits, habitTags, entries, tags,
} from "./schema.ts"
import {faker} from "@faker-js/faker"

const seed = async() => {
    console.log('🌱 Starting Database seed.....')
    try{
        console.log("Clearning existing data...")
        await db.delete(entries)
        await db.delete(habitTags)
        await db.delete(users)
        await db.delete(habits)
        await db.delete(tags)

        console.log("Creating demo users....")
        const fakeUsers = Array.from({length:10}, ()=>({
            email: faker.internet.email(),
            firstName: faker.person.firstName(),
            lastName: faker.person.lastName(),
            password: faker.internet.password(),
            username: faker.person.fullName()
        }))

        const userResult = await db.insert(users).values(fakeUsers).returning()

        console.log("Creating tags...")
        let animals =  faker.helpers.uniqueArray(faker.animal.type, 10)
        const fakeTags = Array.from({length:10}, (_, index)=>({
            name: animals[index],
            color: faker.color.cssSupportedFunction()
        }))
        const tagResult = await db.insert(tags).values(fakeTags).returning()

        console.log("Creating habits...")
        const fakeHabits = Array.from({length:10}, (_, index)=>({
            userId: userResult[index].id,
            name: faker.lorem.sentence(1),
            description: faker.lorem.sentence(2),
            frequency: "daily",
            targetCount: 1
        }))

        const habitResult = await db.insert(habits).values(fakeHabits).returning()
        
        const fakeHabitTags = Array.from({length:10}, (_, index)=>({
            habitId: habitResult[index].id,
            tagsId: tagResult[index].id
        }))
        await db.insert(habitTags).values(fakeHabitTags)

        console.log("Adding Completeion Entries....")
        
        const today = new Date();
        today.setHours(12,0,0, 0)

        const randomDays = Array.from({length:10}, ()=>Math.floor(Math.random()*10 + 1))

        for(let j = 0; j < 10; j++){
            for(let i = 0; i < randomDays[j]; i++){
                const date = new Date(today)
                date.setDate(date.getDate()-i)
                await db.insert(entries).values({
                    habitId: habitResult[j].id,
                    completionDate: date
                })
            }
        }

        console.log('✅ Database seeded successfully!')
    }catch(e){
    console.error('❌ Seed failed:', e)
    throw e

    }
}

if(import.meta.filename === `${process.argv[1]}` ){
    seed()
    .then(()=>process.exit(0))
    .catch((e)=>{
        console.error(r)
        process.exit(1)
    })
}

export default seed