const cubes = document.querySelectorAll('.cube');
const zones = document.querySelectorAll('.dropzone');

let draggedCube = null;

cubes.forEach(cube => {
  cube.addEventListener('dragstart', (e) => {
    draggedCube = cube;
    e.dataTransfer.setData('text/plain', cube.dataset.group);
  });
});

zones.forEach(zone => {
  zone.addEventListener('dragover', (e) => {
    e.preventDefault();
    const cubeGroup = draggedCube.dataset.group;
    const zoneNumber = zone.dataset.zone;

    if (cubeGroup === zoneNumber) {
      zone.classList.add('over-valid');
      zone.classList.remove('over-invalid');
    } else {
      zone.classList.add('over-invalid');
      zone.classList.remove('over-valid');
    }
  });

  zone.addEventListener('dragleave', () => {
    zone.classList.remove('over-valid', 'over-invalid');
  });

  zone.addEventListener('drop', (e) => {
    e.preventDefault();
    zone.classList.remove('over-valid', 'over-invalid');

    const cubeGroup = draggedCube.dataset.group;
    const zoneNumber = zone.dataset.zone;

    if (cubeGroup === zoneNumber) {
      zone.appendChild(draggedCube);
    }
  });
});