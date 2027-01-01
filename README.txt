Marathon strength, in motion — home-screen app

These files are the whole app. Put them on any https web host, open the address on your
iPhone in Safari, then Share → Add to Home Screen.

Easiest free host (GitHub Pages):
  1. github.com → New repository (for example "strength"), public.
  2. Add file → Upload files → drop all the files from this folder → Commit.
  3. Settings → Pages → Source: "Deploy from a branch", branch main, folder / (root) → Save.
  4. After a minute the page is at https://<your-user>.github.io/strength/
  5. On the iPhone: open that address in Safari → Share → Add to Home Screen → Add.

Files:
  index.html               the page (self-contained apart from the 3D library and fonts from CDNs)
  manifest.webmanifest     app name, colours and icons
  icon-180.png, icon-192.png, icon-512.png, icon-512-maskable.png
  sw.js                    offline cache (registers only when served over https)
  avatar-male.json         the figures: our own man and woman, built from the CC0 MakeHuman base (body, clothes, sneakers, hair,
  avatar-female.json       eyes, brows, teeth) and rigged to the bones the app drives. He wears a navy tee and charcoal shorts, she a
                           navy tee and charcoal leggings; the clothes are skinned to the body so they move with it without artifacts.
                           The page itself carries no figure: the one matching the coach (or the Figure setting) is fetched once
                           (about 3 MB) and kept offline by the service worker; the other is fetched when first chosen.
  voices.json              the list of built-in coaches (the first one is the default)
  voice-<name>.mp3/.json   one pack per coach: every line the coach can say, pre-recorded
                           Bella and Fenrir (American), Emma and Fable (British). The coaches play as ordinary audio,
                           so the voice follows AirPlay, Bluetooth and a mirrored TV together with the music. Pick one
                           under Builder → Voice coach → Voice; only the chosen coach is downloaded (16 MB, once, then
                           kept offline). The phone's own speech voice is used only if no pack can be loaded.

Routine camera: while a routine plays, the camera directs itself — a slow orbit around the demonstration, then a fresh angle and
distance every few seconds through the sets, each shot with a gentle drift. Pick a view (Angled, Side, End-on, Top), drag,
pinch or use the arrow keys and that view holds; Auto hands the camera back.

Contact calibration: for every drill and figure the app measures the posed body once and settles it on whatever it
touches: a forearm and a flat hand (thumb included) on the floor, a shin and foot resting on the Copenhagen bench, the
hips on the chair, a kneeling foot or a planted foot on the mat, arms pressing into the floor. Props are placed where the
body can actually use them (the bench runs across the body, the step is clear of the tapping foot).

Natural motion (breathing, weight shifts, blinks, eye contact, a mouth that follows the coach's voice) is on by default;
Builder → Voice coach has the switch and the Figure choice (matches the coach / man / woman).

Movement: no two reps are identical — each rep draws its own timing curve, depth and small drift of the hips, shoulders and
head; the arms and head run a beat ahead of the body; the eccentric half settles with a dip. A balance pass keeps the centre
of mass over the standing foot (or the feet, knees and seat that carry the weight), so single-leg work shows the real
counter-lean. Muscles bulge a few millimetres with the joint that loads them (biceps, triceps, deltoids, quads, hamstrings,
calves, glutes), scaled by the drill's effort; the clothes move with them. The hair trails the head with a spring (integrated in
small steps, so a slow frame cannot fling it). At peak effort the lips part with the breath. Hands never chase a target the arm
cannot reach: the gorilla row's weights rest on the floor at wrist height from a plank and hinge sized to the arms, and the
squat-to-stand swings hanging arms down to the toes and up past the knees instead of snapping to them.

Life: the figure breathes in real time (faster with effort, deeper at rest), the chest lifting and the shoulders rising a touch
on each inhale, so it keeps breathing while the clock is frozen in a set-up or rest block, where after a moment it also settles
into an idle, the weight drifting from one foot to the other. The gaze goes where a coach's would: ahead when upright, at the
floor a couple of metres out in a hinge, just past the hands in a plank, at the weight when it is overhead or above the face;
the head takes part of the turn and the eyes the rest. Free hands rest in a light curl (little finger most, thumb beside the
index), hanging arms keep a soft elbow, and the two arms are never quite symmetric. The Motion lab's left figure is now the
plain engine, with Gaze and Hands-and-arms toggles on the right.

Shoulder girdle: the rig's clavicle stands in for clavicle and scapula together. As an arm rises past 50 degrees the shoulder
joint rises with it (up to ~4.5 cm overhead); a reach forward protracts the shoulder (up to ~3 cm, a planted hand only a
little), a pull back retracts it. It is set before each arm is solved, so planted hands and held weights are unaffected.

Form, checked against each drill's own cues: the figure stands tall (a soft knee of ~18 degrees instead of 27); squats sit
back with the chest forward so the knees stop over the toes instead of well past them (the handstand-clap squat, the stair
squat, the elevated lunge); the knee-touch squat is a skater squat (hinge forward, hips back, the free knee lands behind the
stance heel); the side lunge is a big step with the trailing leg long and the bent knee over the foot; the lateral transfer
is wide enough for the far leg to be long and the knees over the feet; the woodchop's weight travels at arm's length; the
hip airplane and the single-leg deadlift keep a soft stance knee; pogos are small hops with a soft knee; leg circles, hip
abductions and the opener stand tall; the toe raise pivots on the heel (measured per figure) with straight legs.

Mesh: the clothing meshes are coarse (rings every ~4 cm) and their skin weights jumped between neighbouring vertices at
the crotch and the armpit, which tore open as dark spikes in a deep hinge. At load the weights are relaxed over the mesh
(twice everywhere on the clothes, more around the crotch, the armpits and the knees) and the top and leggings are
subdivided once (Loop), so a bent knee is a curve and a deep squat keeps its shape. The top's hem takes the weights of
the pants' waist where the two overlap, so in a deep hinge the hem curls with the hips instead of sticking out over them
as a stiff flap with a gap beneath. The calibration sweeps measure the original vertices only, so start-up is unchanged.

Wall: a drill with lean:{box} (the leaning toe raise) has its wall placed by a contact calibration — the most posterior
point of the back over the rep sets the wall face (1 cm into the cloth), the balance pass stands down because the wall
carries the weight, and the hair is pressed flat to the wall face instead of passing through it.

Player: a work block or a demonstration that ends mid-rep finishes the rep before the figure holds the start pose (the
countdown waits for it), and the rep count carries on into the set so nothing jumps at "go". The demonstration that
starts during the rest before a drill carries on into its intro. A rest on the same drill brings the free hands to the
hips and back to the start pose for the last moment; after a set the figure breathes hard, calming over the rest.

Squat to stand: the hinge keeps a flat back and bends the knees as much as the toes need; the hands hang, then ride down
with the shoulders to just above the toes as the hinge finishes, the fingers close round the toe tips as the pull begins,
the hips drop into a full deep sumo squat (feet a little wide and turned out, hips between the heels, knees pushed out,
elbows inside them, chest up to 30° from vertical, head level) holding the shoe tips, and on the stand the hands let go
as the hips rise, the arms swinging forward and then overhead in front of the body, the fists opening on the way up.

Build stamp: the footer (More tab) shows "Build <service worker version>", so a phone can tell which build it is running;
GitHub Pages takes a few minutes after a push, and the page is fetched fresh on each open.

Studio: a pool of light on the floor under the figure that fades into the page (it follows the light/dark theme), a soft
vignette on every stage, and a warm wrap term on the skin so the terminator on the face and arms is soft instead of a hard
edge. One transparent plane and a shader constant.

Light and equipment: a studio light set (key, fill, rim, soft room environment) with a contact shadow pooled under the feet
and body in the demonstration view. Hex dumbbells with knurled steel handles; a flat latex loop band that runs round the
outside of each ankle (or to a floor peg) and stretches with the movement. A single dumbbell held in both hands (woodchop, pullover,
skull crusher, hollow hold, lying march) is gripped by its handle like a short bar, both fists on it and the heads out past the hands,
the handle square to the forearms.

Updating: replace index.html (and bump VERSION in sw.js) — the app picks up the new page on its next open while online.
The voice files only change when the coach's lines change.

Seat. A garment's glutes are rigid pelvis geometry, so in a deep squat they kept their standing shape and swung out behind
with the pelvis tilt. Two things fix that: thigh skin weights no longer reach up past the hip joint (the seat does not
swing with the thigh), and a per-vertex field built on the rest pose moves the glutes toward the hip axis in the vertex
shader after skinning, scaled by each hip's flexion past a half squat, the way the glutes flatten against the hamstrings.
Lower garments only; the top's hem follows the pants' waist as before.

Leggings. The woman's leggings are charcoal rather than black (the texture lifted 1.5x in avatar-female.json), so the
seat, thigh and calf read as separate forms in a deep squat instead of one black mass.

Rig. The figures are rebuilt (mh/mh_build2.py) with MakeHuman's five spine bones and three neck bones kept, a twist bone on
every limb segment (upper arm, forearm, thigh, calf) and the thighs hanging from the pelvis. The engine bends the trunk along
the chain with a profile (lumbar less, thoracic more) instead of at two joints, pitches the neck over three bones, keeps its
chest reference at the old Spine2 height so every drill's numbers mean what they did, and a pass at the end of each pose
splits a segment's roll between the joint half and the far half (the far joint stays put exactly), so a pronated forearm
twists gradually instead of all at the elbow.

Hem. The lower 10 cm of the tee is drawn in to just off the body at build time, and the seat field moves the tee's hem with
the seat, so a hinge no longer opens a gap under the hem with a peak at the centre seam.

Director. The work shots no longer include low angles from behind (they put the seat full-frame in every squat and hinge);
the rear quarter is shown only from above, and the demo orbits toward the front.

Audit. The contact audit now tests probes against the skinned surfaces themselves (re-skinned on the CPU each frame) rather
than rest-pose parts moved rigidly with their bones, so twist bones, blended weights and the seat field all count. It found
contacts the old audit missed (fingers brushing the thighs in hinges, forearms against the inner thighs at the squat bottom).
