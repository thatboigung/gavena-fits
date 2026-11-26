// Each pair treats the same narrative beat from a different angle.
const passages = [
  [`I had the day mapped out in handwriting small enough to hide,
had an answer for the easy questions and a reason to be outside.
Then something slid sideways, half a step, no thunder, no sign.
I kept walking through the moment like I could walk back into my time.`,
   `The morning looked ordinary from the middle of the street,
everybody had a place to be and a reason to move their feet.
I was making lists in my head, clipping minutes off the ends,
when the plan stopped looking like a place I could get to again.`],
  [`Mind on the minute, minute on the move, I nearly missed the sound,
the one small thing that made me turn instead of looking down.
My mouth had a quick reply and my hands had a different idea.
I put the reply away for a second and let the whole thing get clear.`,
   `I almost filled the space as soon as it opened in front of me,
said the first thing that came to mind so nobody could look and see.
But the air had a shape to it when I gave it time to settle.
The smallest noise cut through my hurry like a spoon against a kettle.`],
  [`My first thought sounded certain till I tried to say it out loud.
The end of the sentence got swallowed somewhere between me and the ground.
I took a breath at the wrong place; the pause still gave me a clue.
If the story could start anywhere, what would I choose to tell you?`,
   `I had a line in my throat with the sharp edges facing out,
and a softer one behind it I could barely get my mouth around.
I tried the sharp one first in my head and heard where it would land.
Then I held it in the quiet long enough to understand.`],
  [`There was a version I could tell where I knew what I was doing,
where every step I took was part of something I’d been pursuing.
That version never says how long my feet stayed right where they were,
or how I watched the smallest thing get sharp while the rest went blurred.`,
   `I could make this sound big by adding a crowd that wasn’t there,
make my voice sound steady, put a brighter light in the air.
But I remember the tiny scrape and where it caught my ear.
I remember wanting one more minute before the moment got here.`],
  [`Backtrack, half lap, I remembered a day from before,
when somebody gave me a minute without asking what it was for.
I’d thanked them like it cost them nothing, a quick word on the way out.
Now I could feel the weight of that minute and what it was about.`,
   `The thought took me back to a place I hadn’t pictured in years,
a room where you could tell who’d come in just by what you could hear.
I’d spent so long trying to leave that room out of my story.
It had kept the part of my voice that never had to perform for me.`],
  [`I tried to line the two memories up on the edge of a beat.
One kept dragging behind, one wanted to run ahead of my feet.
So I let one finish speaking before I let the other begin.
You can keep a little space for the things that need space to fit in.`,
   `Two pictures in my head and neither wanted to leave,
one catching light from the window, one tugging on my sleeve.
I didn’t have to explain why they met here in the middle.
I could move from one to the next and let the listener hear the riddle.`],
  [`I had spent a long time calling speed the same thing as nerve,
rushing to the end so the wrong word never got what it deserved.
This time I let a word sit crooked for a count of two.
It sounded more like the way I talked when I was talking to you.`,
   `Quick feet, held breath, I had practice at getting through,
saying enough to seem busy with something better to do.
I heard the little hitch in my voice when the sentence got honest.
It was there every time except when I was trying to hide it.`],
  [`I could hear somebody else moving through their own afternoon.
Their steps came in late like a quiet answer across the room.
If I tell it all from my side, I make their world disappear.
I leave a little gap in the line for the sound they might hear.`,
   `The script in my head had everybody else standing still,
waiting in place for the thing I needed to do or to feel.
Then I saw how much of the day carried on outside my frame.
Somebody else had a story here that never used my name.`],
  [`I went back to the detail I’d almost left out when I spoke,
the ordinary part that held when the rest of the picture broke.
I said it once without trying to lift my voice at the end.
It made the whole thing feel close enough to be happening again.`,
   `What sticks with me isn’t the speech I could give about growth.
It’s the gap before I moved and the weight I put on my toes.
If I have to choose one detail to carry all the way home,
I’ll take the one that sounds like itself when I say it alone.`],
  [`No clean cut from the thing I thought to the thing I knew,
just a little less pretending every time I made it through.
I didn’t suddenly trust the room or know what the next day meant.
I caught myself listening harder and called that time well spent.`,
   `I wished for a door that could swing right open at the end,
a click that meant the whole day had worked out as planned.
I got a choice small enough to miss if I blinked on the turn.
I took it, then I had something I could actually return to.`],
  [`I took the long way through the words I’d put away in my head.
Some worked better spoken and some worked better left unsaid.
I pulled a big phrase off the page and put a plain one there.
The space around it let me hear what else had been in the air.`,
   `I tested the thought in my kitchen before I carried it out,
said it under the sound of the tap and over the old familiar doubt.
It held together at half volume, with nobody reacting.
I knew I could keep it without checking whether somebody was clapping.`],
  [`The day kept adding little things that wanted to be heard.
I counted the steps on the way back and kept the last few words.
I wasn’t making a lesson out of everything I’d seen.
I was trying to let the moment stay a little less neat and clean.`,
   `I didn’t leave the moment behind when my shoes left the place.
It followed like a thought I could hear but couldn’t quite trace.
By evening I had the outline, a few marks and a gap.
I gave each one a line to see how the picture might come back.`],
  [`Later I nearly told the story with the ending out in front,
as if knowing where it went was the same as knowing what I want.
I moved the last thought down and let the earlier details breathe.
I heard the person I had been before I knew what I would need.`,
   `When I got home I started at the end and worked my way back.
I found one thought I’d polished until it no longer had a scratch.
The scratch was how I knew which memory I was reaching for.
I wrote it into the line and let the line sit on the floor.`],
  [`Somebody might hear the first part and think they know the rest.
I leave a little room for the line that sits low in my chest.
It doesn’t hit the loudest, it just changes where the others land.
I say it at the speed I’d use if I needed you to understand.`,
   `I thought the heavy part would need a heavier set of drums.
Now I can hear what happens when I leave one count undone.
Your ear keeps walking forward, the thought turns where it stands.
The smallest drop in my voice can do more than a show of hands.`],
  [`There’s a pace I use when I know somebody is waiting for me.
And another when I’m alone and I’ve got the next half hour free.
I tried the ending both ways with the same four lines in sight.
The slower one left enough silence for the memory to get it right.`,
   `I keep coming back to the moment where a word could go either way.
Lift it a little and it sounds like something I still need to say.
Let it drop and the story feels like a thing I’ve laid down.
I can choose in the middle of the breath when I hear the sound.`],
  [`If I come through here again, I might look in another direction,
find a mark I missed before or hear a different inflection.
I don’t need the same ending every time I pick up the pen.
I need to be able to say where I was and walk out of it again.`,
   `When I tell it next time I might leave the first word hanging,
let the weight of the last one fall where I catch my breathing.
The day is already gone, but I can hear what it gave me.
It still turns up in my mouth sometimes when nobody asks me.`]
]

export function longformLyrics(scene, memory, pivot, variation) {
  const [opening, detail, change, ending] = scene
  const [memoryOpening, memoryDetail] = memory
  const blocks = passages.map((pair, index) => pair[(variation >> (index % 7)) & 1])
  return [
    opening,
    blocks[0], blocks[1],
    detail,
    blocks[2], blocks[3], blocks[4],
    [memoryOpening, memoryDetail].join('\n'),
    blocks[5], blocks[6],
    pivot.join('\n'),
    blocks[7], blocks[8],
    change,
    blocks[9], blocks[10], blocks[11], blocks[12],
    ending,
    blocks[13], blocks[14], blocks[15]
  ].join('\n\n')
}
