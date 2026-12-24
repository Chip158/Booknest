# Looks tester: findings in STREETS and LANDMARKS (test link 6, m14)

## [high] streets: Every maple and cherry tree has loose branches hanging beside a cut-off trunk
Steps: Fall or spring, stand near any round-crowned tree and look at the top of its trunk. Good spots: x 100, z -60 facing south; x -46, z -100 facing north; x 128, z -14 facing east; x 6, z -52 facing north.
Seen: The trunk ends in a flat top below the crown. Two thick branch stubs hang down from the crown like an upside-down V, with blunt ends in the air, and sky shows between them and the trunk. These trees stand all over town and this shows in nearly every fall and spring picture.
Cause: ST.maple (line 8490): add('leaf',branchG,...,-a,.78) tilts each bough inward at the top instead of outward. The last number probably needs the other sign (-.78) so the bough starts at the trunk and leans out. The trunk also stops short of the middle cloud.

## [high] landmarks: Station platform: a row of see-through triangles in the brick wall
Steps: Any hour, walk onto the platform behind Rain City Station (x 147, z 0) and look at the building.
Seen: A saw-tooth row of triangular holes runs across the wall above the platform door. Through them you see the station's floor mosaic and picture rails inside. Same by day, at dusk and at night.
Cause: The fading canopy takes part of the wall with it: flPeel({id:'canopy',...hd:2.8,y0:4.3,y1:5.3,op:.13}) at line 24857. Its box is centred 2.7 behind the wall but is 2.8 deep, so it reaches .1 into the wall and picks up every wall triangle whose middle lies inside. Those are drawn at 13 percent. A smaller hd (about 2.6) or a skip for the wall mesh should fix it.

## [medium] streets: Fallen leaves on the lawns are plain coloured rectangles as big as his head
Steps: Fall, any lawn under a maple: x 100, z -60; x 6, z -66; x -15, z -24; x 119, z 60.
Seen: Flat orange, red and yellow squares with straight edges lie on the grass, up to about twice the length of his shoe, right beside proper star-shaped falling leaves. They look like sheets of paper. Pale squares also lie on the lawns in spring.
Cause: Line 9276 ff: the litter is a bare THREE.PlaneGeometry(.55,.45) with a plain ToonM and no leaf cut-out. Six per maple are scaled 1.5 to 2.5. It needs the leaf shape of the falling leaves and a smaller size.

## [medium] landmarks: Lookout Hill: the grass slope is a bare olive tent you can walk into, and it lies over the promenade
Steps: Go to the foot of the hill: x -46, z -94 and push north; also look from x -57, z -92 facing north and from x -55, z -100 facing south-east.
Seen: The slope is large flat olive planes without grass or leaves, with a hard edge against the leafy yellow lawn (flat green in spring and snow too). From the promenade its edge looks like a giant plank leaning across the path. With the stick he walks through the surface and along the stone wall inside the hollow (-46,-94 -> -40.8,-106.9 at ground height).
Cause: The bank() faces in LM.K_hill are one-colour planes from the wall foot out to 7.5. V21.seg only has the stone wall, not the slope foot. The lookout is with a colleague now, but this is a plain mistake.

## [medium] landmarks: The Fogwell is a leftover of the old town, outside and inside
Steps: Outside: x 30, z -52 facing north and x 30, z -76 facing south. Inside: enter the lobby.
Seen: Outside: large blurred bricks and out-of-focus windows directly above a sharp sign. At the back a blank wall meets the grass without a base. The windows are flat dark slabs, and almost none were lit at 21:00. Inside: a huge dark empty hall with a different floor (small ticks across the boards), black areas for walls, a desk, a few chairs, two plants and empty shelves. Every other room is full.
Cause: The outer wall is still a low-resolution painted texture and the lobby was not part of the room rebuild (I found no RS.fogwell).

## [medium] streets: Empty lots are hard green rectangles on the yellow autumn lawn
Steps: Fall: x 60, z 20 (Cinema Corner); x 74, z -48 and x 78, z -30 (Cedar Ave North); x -40, z 60 and x -22, z 64 (Maple Row); x 5, z 64 (Corner Green); x 122, z 20 (Parkside).
Seen: Flat olive-green sheets in two tones, with a dark edge line and no leaves or grass on them, lie on the golden lawn like carpets. On Corner Green two bright summer-green balls stand among the orange trees. In spring the same sheets show as a different green.
Cause: The lot ground uses its own colours and no lawn texture, so it does not follow the season. The bright bushes on Corner Green do not follow it either.

## [medium] streets: The dry corn field looks like a field of wooden spikes with little crosses
Steps: Fall, walk to x 111, z 42 facing east (between the lake and the railway).
Seen: Dozens of thick beige cones as tall as his shoulders, each with small boards stuck across. Nothing says corn. From Maple Row and across the lake it reads as a palisade or a graveyard of crosses.
Cause: The stalks are fat cones and the leaves are straight boxes. They need thin stalks, hanging leaves and a few cobs.

## [medium] landmarks: Station platform floor is burnt out to near white in sunshine
Steps: Clear day around 13:00, x 147, z -14 or z 22 on the platform.
Seen: A completely plain floor with no joints. The pixels are 255,247,228, brighter than anything around it, and it fills up to half the screen.
Cause: Very light plain material in full sun without a paving texture.

## [low] streets: The post of the Lookout Hill sign stands in front of the lettering
Steps: x -9.3, z -90 facing north.
Seen: The green post crosses the board and hides letters: 'LOOKO|T HILL', 'publi| stair'. The little arrow is almost invisible.
Cause: Line 8381: the post is a cylinder of radius .07 at the same spot, and the text lies behind its front.

## [low] landmarks: Waterfront Wheel ticket booth has no window, door or counter
Steps: x -62, z 14 facing west, and from the wheel side x -74, z 14 facing east.
Seen: A closed red and white striped tube with a roof stands in the middle of the gangway. No opening showed from the front, the wheel side or the edges I could see.
Cause: The booth is only a striped drum and a cone.

## [low] streets: The park's brick path runs over the bank and stops at the water
Steps: x 73, z 22 facing east; push forward.
Seen: The pavement slab lies on top of the muddy shore and ends with a straight cut at the water, with no step or landing. He stops at x 80.6.
Cause: Old straight walk of the 'park' place against the new lake outline.

## [low] streets: The lake path is flat brown with hard colour jumps
Steps: x 96, z 36 facing north, x 100, z 7 facing south, or x 80, z 14 facing north-west.
Seen: The bark path has no texture and changes from light to dark brown in a straight line across the path, piece by piece.
Cause: Each piece of the ring gets its own random tint (V21.build.park).

## [low] streets: Old and new trees and bushes stand side by side
Steps: Wendell's back yard x 14, z 33 or x 24, z 28; lawns at x -13, z -88 and x -50, z -60.
Seen: A pale green fir of three plain cones stands right in front of the new firs with scalloped skirts. On many lawns smooth two-tone barrel-shaped bushes stand next to the new leafy ones and read as boulders.
Cause: A few old fir and round-bush models were not replaced.

## [low] landmarks: Lighthouse keeper's hut: blank tan window, and a white strip through the roof tiles
Steps: x -59.5, z -101 facing north-west.
Seen: The window is a plain mustard rectangle without frame or glass. A thin white strip breaks through the red tiles. The ferry hut's roof has similar strips and its lit side is a bare pale panel.
Cause: The window has no frame part. Probably a beam or snow strip sits slightly above the roof plane.

## [low] landmarks: Fine diagonal stripes on the lighthouse wall
Steps: Fall, 13:00, x -60, z -104 facing the lighthouse.
Seen: A hatch of thin diagonal lines on the wall faces that the sun only grazes.
Cause: Shadow acne: the shadow bias is too small for faces nearly parallel to the sun.

## [low] streets: The yellow willow at the lake grows its hanging leaves in one jump
Steps: Fall, walk east on Main Street past x 33.7 (z 4) and watch the yellow tree on the right behind Cedar Avenue.
Seen: At x 32.5 the willow is a bare trunk with a flat cap. At x 34.8 all its hanging branches are there at once, with reeds and other lake pieces.
Cause: The lake's detail meshes switch on together at about 60 to 88 units with no fade.
