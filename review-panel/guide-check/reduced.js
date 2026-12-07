ok('the example honours the reduced-motion preference', matchMedia('(prefers-reduced-motion: reduce)').matches);
await settled();
ok('the restored piece is at its requested view', Math.abs(A.view.zoom - A.goal.zoom) < .001 && A.view.target.distanceTo(A.goal.target) < .01);
return finish();
