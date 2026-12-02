const fragment = document.getElementsByClassName('fragment')
const pages = document.querySelectorAll('section')

pages[0].classList.add('actuelle')
pages[1]?.classList.add('next')

let pageIndex = 0
let index = -1
const nombrePage = pages.length

let elemParPage = []
let fragmentKeys = []

pages.forEach((page, pageIndex) => {
    const elems = page.querySelectorAll('.fragment')
    elemParPage[pageIndex] = {}
    fragmentKeys[pageIndex] = []
    elems.forEach((elem, index) => {
        const fragmentIndex = elem.dataset.fragmentIndex
        const key =
            fragmentIndex === undefined || fragmentIndex === ''
                ? `auto-${index}`
                : `fragment-${fragmentIndex}`
        if (!elemParPage[pageIndex][key]) {
            elemParPage[pageIndex][key] = new Set()
            fragmentKeys[pageIndex].push(key)
        }
        elemParPage[pageIndex][key].add(elem)
    })
})

function next() {
    console.log(fragmentKeys[pageIndex].length, fragmentKeys[pageIndex])
    if (index < fragmentKeys[pageIndex].length - 1) {
        index++
        const fragments = elemParPage[pageIndex][fragmentKeys[pageIndex][index]]
        if (fragments) {
            fragments.forEach((e) => {
                e.classList.add('visible')
            })
        }
        return
    }

    if (pageIndex < elemParPage.length - 1) {
        pages[pageIndex].classList.remove('actuelle')
        pages[pageIndex].classList.add('last')
        index = -2
        pageIndex++
        pages[pageIndex].classList.add('actuelle')
        pages[pageIndex].classList.remove('next')

        setTimeout(next, 1000)
    }
}

function prev() {
    if (index >= 0) {
        const fragments = elemParPage[pageIndex][fragmentKeys[pageIndex][index]]
        fragments.forEach((e) => {
            e.classList.remove('visible')
        })
        index--
        return
    }

    if (index <= -1 && pageIndex > 0) {
        pages[pageIndex].classList.remove('actuelle')
        pages[pageIndex].classList.add('previus')
        pageIndex --
        index = fragmentKeys[pageIndex].length - 1
        pages[pageIndex].classList.remove('last')
        pages[pageIndex].classList.add('actuelle')
    }
}

document.addEventListener('keydown', (e) => {
  if (e.code === 'Space' || e.code === 'ArrowRight') {
    e.preventDefault();
    next();
  }
  if (e.code === 'ArrowLeft') {
    e.preventDefault();
    prev();
  }
});

document.addEventListener('click', () => {
  if (window.getSelection().toString()) return;
  next();
});