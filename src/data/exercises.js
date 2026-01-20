export const workoutPrograms = {
  upperBody: {
    id: 'upperBody',
    name: 'Upper Body Strength',
    duration: 45,
    level: 'Srednji',
    exercises: [
      {
        id: 1,
        name: 'Bench Press',
        nameSr: 'Potisak na klupi',
        sets: 3,
        reps: 8,
        restTime: 90,
        muscleGroup: 'Chest',
        muscleGroupSr: 'Grudi',
        equipment: 'Barbell',
        videoUrl: 'https://www.youtube.com/watch?v=gRVjAtPip0Y',
        thumbnailUrl: 'https://img.youtube.com/vi/gRVjAtPip0Y/maxresdefault.jpg',
        gifUrl: 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Barbell_Bench_Press/0.jpg',
        description: 'Lezi na ravnu klupu, spusti šipku do grudi, potisni nazad sa kontrolom.',
        tips: ['Drži laktove pod uglom od 45°', 'Aktiviraj grudi pre pokreta', 'Ne odbiј šipku od grudi']
      },
      {
        id: 2,
        name: 'Barbell Row',
        nameSr: 'Veslanje sa šipkom',
        sets: 3,
        reps: 10,
        restTime: 90,
        muscleGroup: 'Back',
        muscleGroupSr: 'Leđa',
        equipment: 'Barbell',
        videoUrl: 'https://www.youtube.com/watch?v=FWJR5Ve8bnQ',
        thumbnailUrl: 'https://img.youtube.com/vi/FWJR5Ve8bnQ/maxresdefault.jpg',
        gifUrl: 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Barbell_Bent_Over_Row/0.jpg',
        description: 'Savij se napred, drži šipku, vuci ka stomaku aktivirajući leđa.',
        tips: ['Zadrži ravna leđa', 'Vuci laktovima, ne rukama', 'Stisni lopatice na vrhu']
      },
      {
        id: 3,
        name: 'Shoulder Press',
        nameSr: 'Potisak iznad glave',
        sets: 3,
        reps: 10,
        restTime: 60,
        muscleGroup: 'Shoulders',
        muscleGroupSr: 'Ramena',
        equipment: 'Dumbbells',
        videoUrl: 'https://www.youtube.com/watch?v=qEwKCR5JCog',
        thumbnailUrl: 'https://img.youtube.com/vi/qEwKCR5JCog/maxresdefault.jpg',
        gifUrl: 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Dumbbell_Shoulder_Press/0.jpg',
        description: 'Potisni bučice iznad glave sa kontrolom.',
        tips: ['Zadrži core aktivan', 'Ne zabacuj glavu nazad', 'Kontrolisano spuštanje']
      },
      {
        id: 4,
        name: 'Bicep Curls',
        nameSr: 'Pregib bicepsa',
        sets: 3,
        reps: 12,
        restTime: 60,
        muscleGroup: 'Arms',
        muscleGroupSr: 'Ruke',
        equipment: 'Dumbbells',
        videoUrl: 'https://www.youtube.com/watch?v=ykJmrZ5v0Oo',
        thumbnailUrl: 'https://img.youtube.com/vi/ykJmrZ5v0Oo/maxresdefault.jpg',
        gifUrl: 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Dumbbell_Curl/0.jpg',
        description: 'Pregni ruke sa bučicama ka ramenima, drži laktove uz telo.',
        tips: ['Ne ljuљaj telo', 'Fokus na biceps', 'Kontrolisano spuštanje']
      },
      {
        id: 5,
        name: 'Tricep Dips',
        nameSr: 'Sklekovi za triceps',
        sets: 3,
        reps: 12,
        restTime: 60,
        muscleGroup: 'Arms',
        muscleGroupSr: 'Ruke',
        equipment: 'Bodyweight',
        videoUrl: 'https://www.youtube.com/watch?v=6kALZikXxLc',
        thumbnailUrl: 'https://img.youtube.com/vi/6kALZikXxLc/maxresdefault.jpg',
        gifUrl: 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Tricep_Dips/0.jpg',
        description: 'Spusti se i podigne koristeći tricepse na klupi ili paralelkama.',
        tips: ['Laktove drži uz telo', 'Spusti se do 90°', 'Isključi ramena']
      },
    ]
  },
  lowerBody: {
    id: 'lowerBody',
    name: 'Lower Body Power',
    duration: 50,
    level: 'Napredni',
    exercises: [
      {
        id: 6,
        name: 'Squats',
        nameSr: 'Čučnjevi',
        sets: 4,
        reps: 8,
        restTime: 120,
        muscleGroup: 'Legs',
        muscleGroupSr: 'Noge',
        equipment: 'Barbell',
        videoUrl: 'https://www.youtube.com/watch?v=ultWZbUMPL8',
        thumbnailUrl: 'https://img.youtube.com/vi/ultWZbUMPL8/maxresdefault.jpg',
        gifUrl: 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Barbell_Squat/0.jpg',
        description: 'Spusti se u čučanj drљeći ravna leđa, podigne se kroz pete.',
        tips: ['Kolena prate prste na nogama', 'Duboko kao što možeš', 'Drži grudi gore']
      },
      {
        id: 7,
        name: 'Deadlifts',
        nameSr: 'Mrtvo dizanje',
        sets: 4,
        reps: 6,
        restTime: 150,
        muscleGroup: 'Back',
        muscleGroupSr: 'Leđa',
        equipment: 'Barbell',
        videoUrl: 'https://www.youtube.com/watch?v=ytGaGIn3SjE',
        thumbnailUrl: 'https://img.youtube.com/vi/ytGaGIn3SjE/maxresdefault.jpg',
        gifUrl: 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Barbell_Deadlift/0.jpg',
        description: 'Podigni šipku sa poda do kukova drљeći ravna leđa.',
        tips: ['Šipka uz noge', 'Ravna leđa uvek', 'Diљi preko nogu, ne preko leđa']
      },
      {
        id: 8,
        name: 'Leg Press',
        nameSr: 'Potisak nogama',
        sets: 3,
        reps: 12,
        restTime: 90,
        muscleGroup: 'Legs',
        muscleGroupSr: 'Noge',
        equipment: 'Machine',
        videoUrl: 'https://www.youtube.com/watch?v=IZxyjW7MPJQ',
        thumbnailUrl: 'https://img.youtube.com/vi/IZxyjW7MPJQ/maxresdefault.jpg',
        gifUrl: 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Sled_45_Degree_Leg_Press/0.jpg',
        description: 'Potisni platformu nogama sa kontrolom.',
        tips: ['Puna amplituda pokreta', 'Ne zaključavaj kolena', 'Stopala na širini ramena']
      },
      {
        id: 9,
        name: 'Lunges',
        nameSr: 'Iskoraci',
        sets: 3,
        reps: 10,
        restTime: 60,
        muscleGroup: 'Legs',
        muscleGroupSr: 'Noge',
        equipment: 'Dumbbells',
        videoUrl: 'https://www.youtube.com/watch?v=QOVaHwm-Q6U',
        thumbnailUrl: 'https://img.youtube.com/vi/QOVaHwm-Q6U/maxresdefault.jpg',
        gifUrl: 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Dumbbell_Lunge/0.jpg',
        description: 'Iskorači napred, spusti zadnje koleno prema podu.',
        tips: ['Prednje koleno nad prстом', 'Ravna leđa', 'Podigne se kroz prednju petu']
      },
      {
        id: 10,
        name: 'Calf Raises',
        nameSr: 'Podizanje na prste',
        sets: 3,
        reps: 15,
        restTime: 45,
        muscleGroup: 'Calves',
        muscleGroupSr: 'Listovi',
        equipment: 'Bodyweight',
        videoUrl: 'https://www.youtube.com/watch?v=gwLzBJYoWlI',
        thumbnailUrl: 'https://img.youtube.com/vi/gwLzBJYoWlI/maxresdefault.jpg',
        gifUrl: 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Calf_Raise/0.jpg',
        description: 'Podigne se na prste što više možeš, spusti nazad.',
        tips: ['Puna amplituda', 'Drži balans', 'Kontrolisano spuštanje']
      },
    ]
  },
  fullBody: {
    id: 'fullBody',
    name: 'Full Body Workout',
    duration: 60,
    level: 'Srednji',
    exercises: [
      {
        id: 11,
        name: 'Push-ups',
        nameSr: 'Sklekovi',
        sets: 3,
        reps: 15,
        restTime: 60,
        muscleGroup: 'Chest',
        muscleGroupSr: 'Grudi',
        equipment: 'Bodyweight',
        videoUrl: 'https://www.youtube.com/watch?v=IODxDxX7oi4',
        thumbnailUrl: 'https://img.youtube.com/vi/IODxDxX7oi4/maxresdefault.jpg',
        gifUrl: 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Push-Up/0.jpg',
        description: 'Skloni iz plank pozicije drљeći telo ravno.',
        tips: ['Telo kao daska', 'Laktove pod uglom', 'Core aktivan']
      },
      {
        id: 12,
        name: 'Pull-ups',
        nameSr: 'Zgibovi',
        sets: 3,
        reps: 8,
        restTime: 90,
        muscleGroup: 'Back',
        muscleGroupSr: 'Leđa',
        equipment: 'Pull-up bar',
        videoUrl: 'https://www.youtube.com/watch?v=eGo4IYlbE5g',
        thumbnailUrl: 'https://img.youtube.com/vi/eGo4IYlbE5g/maxresdefault.jpg',
        gifUrl: 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Pull-Up/0.jpg',
        description: 'Podigne se do šipke sa bradom iznad.',
        tips: ['Aktiviraj leđa', 'Ne ljuљaj se', 'Puna amplituda']
      },
      {
        id: 13,
        name: 'Plank',
        nameSr: 'Plank',
        sets: 3,
        reps: 60,
        restTime: 60,
        muscleGroup: 'Core',
        muscleGroupSr: 'Trbuh',
        equipment: 'Bodyweight',
        videoUrl: 'https://www.youtube.com/watch?v=ASdvN_XEl_c',
        thumbnailUrl: 'https://img.youtube.com/vi/ASdvN_XEl_c/maxresdefault.jpg',
        gifUrl: 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Plank/0.jpg',
        description: 'Drži poziciju 60 sekundi sa ravnim telom.',
        tips: ['Ne spuљtaj kukove', 'Laktovi pod ramenima', 'Diљeљ']
      },
    ]
  },
  hiit: {
    id: 'hiit',
    name: 'HIIT Cardio',
    duration: 30,
    level: 'Napredni',
    exercises: [
      {
        id: 14,
        name: 'Burpees',
        nameSr: 'Burpees',
        sets: 4,
        reps: 15,
        restTime: 30,
        muscleGroup: 'Full Body',
        muscleGroupSr: 'Celo telo',
        equipment: 'Bodyweight',
        videoUrl: 'https://www.youtube.com/watch?v=dZgVxmf6jkA',
        thumbnailUrl: 'https://img.youtube.com/vi/dZgVxmf6jkA/maxresdefault.jpg',
        gifUrl: 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Burpee/0.jpg',
        description: 'Skok, skloni, skok nazad - brzo!',
        tips: ['Održavaj ritam', 'Puna brzina', 'Diљeљ pravilno']
      },
      {
        id: 15,
        name: 'Mountain Climbers',
        nameSr: 'Penjači',
        sets: 4,
        reps: 20,
        restTime: 30,
        muscleGroup: 'Core',
        muscleGroupSr: 'Trbuh',
        equipment: 'Bodyweight',
        videoUrl: 'https://www.youtube.com/watch?v=nmwgirgXLYM',
        thumbnailUrl: 'https://img.youtube.com/vi/nmwgirgXLYM/maxresdefault.jpg',
        gifUrl: 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Mountain_Climber/0.jpg',
        description: 'Trči u mestu iz plank pozicije brzo.',
        tips: ['Brzo kolena', 'Kukovi nisko', 'Core aktivan']
      },
      {
        id: 16,
        name: 'Jump Squats',
        nameSr: 'Skokovi iz čučnja',
        sets: 4,
        reps: 15,
        restTime: 30,
        muscleGroup: 'Legs',
        muscleGroupSr: 'Noge',
        equipment: 'Bodyweight',
        videoUrl: 'https://www.youtube.com/watch?v=A-cFYWvaHr0',
        thumbnailUrl: 'https://img.youtube.com/vi/A-cFYWvaHr0/maxresdefault.jpg',
        gifUrl: 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/Jump_Squat/0.jpg',
        description: 'Čučanj pa eksplozivan skok.',
        tips: ['Meko sletanje', 'Čučanj pre skoka', 'Ruke gore']
      },
    ]
  },
};

export const getAllExercises = () => {
  const allExercises = [];
  Object.values(workoutPrograms).forEach(program => {
    allExercises.push(...program.exercises);
  });
  return allExercises;
};

export const getWorkoutById = (workoutId) => {
  return workoutPrograms[workoutId];
};

export const getExerciseById = (exerciseId) => {
  const allExercises = getAllExercises();
  return allExercises.find(ex => ex.id === exerciseId);
};
