const questions = [
	{
		question: 'Какой язык работает в браузере?',
		answers: ['Java', 'C', 'Python', 'JavaScript'],
		correct: 4,
	},
	{
		question: 'Что означает CSS?',
		answers: ['Central Style Sheets', 'Cascading Style Sheets', 'Cascading Simple Sheets', 'Cars SUVs Sailboats'],
		correct: 2,
	},
	{
		question: 'Что означает HTML?',
		answers: ['Hypertext Markup Language', 'Hypertext Markdown Language', 'Hyperloop Machine Language', 'Helicopters Terminals Motorboats Lamborginis'],
		correct: 1,
	},
	{
		question: 'В каком году был создан JavaScript?',
		answers: ['1996', '1995', '1994', 'все ответы неверные'],
		correct: 2,
	}
]

const headerContainer = document.querySelector('#header')
const listContainer = document.querySelector('#list')
const submitBtn = document.querySelector('#submit')

let score = 0
let questionIndex = 0

clearPage()
showQuestion()
submitBtn.onclick = checkAnswer

/* Очищение HTML разметки */
function clearPage() {
	headerContainer.innerHTML = ''
	listContainer.innerHTML = ''
}

/* Размещение вопроса */
function showQuestion() {
	/* Отображение вопроса */
	const headerTemplate = `<h2 class="title">%title%</h2>`
	const title = headerTemplate.replace('%title%', questions[questionIndex]['question'])
	headerContainer.innerHTML = title

	/* Отображение ответов */
	let answerNumber = 1
	for (answerTxt of questions[questionIndex]['answers']) {
		const questionTemplate =
			`<li>
				<label>
					<input value="%number%" class="answer" type="radio" name="answer">
					<span>%answer%</span>
				</label>
			</li>`

		/* let answerHTML = questionTemplate.replace('%answer%', answerTxt)
		answerHTML = answerHTML.replace('%number%', answerNumber)*/

		const answerHTML = questionTemplate.replace('%answer%', answerTxt).replace('%number%', answerNumber)

		listContainer.innerHTML = listContainer.innerHTML + answerHTML // то же что и listContainer.innerHTML += answerHTML
		answerNumber++
	}
}

/* Проверка правильности ответа */
function checkAnswer() {
	/* Находим выбранный вариант */
	const checkedRadio = listContainer.querySelector('input[name="answer"]:checked')

	if (!checkedRadio) {
		submitBtn.blur()
		return
	}

	const userAnswer = parseInt(checkedRadio.value)

	if (userAnswer === questions[questionIndex]['correct']) {
		score++
	}

	if (questionIndex !== questions.length - 1) {
		questionIndex++
		clearPage()
		showQuestion()
		return
	} else {
		clearPage()
		showResults()
	}
}

/* Показываем результаты */
function showResults() {
	const resultTemplate =
		`<h2 class="title">%title%</h2>
		<h3 class="summary">%message%</h3>
		<p class="result">%result%</p>`

	let title, message

	if (score === questions.length) {
		title = 'Поздравляем! 🔥'
		message = 'Вы ответили верно на все вопросы! 👍'
	} else if ((score * 100) / questions.length >= 50) {
		title = 'Неплохой результат! 😉'
		message = 'Вы дали более половины правильных ответов. 👍'
	} else {
		title = 'Стоит постараться 🤗'
		message = 'Пока у вас меньше половины правильных ответов.'
	}

	let result = `${score} из ${questions.length}`

	const finalMsg = resultTemplate.replace('%title%', title).replace('%message%', message).replace('%result%', result)

	headerContainer.innerHTML = finalMsg

	submitBtn.blur()
	submitBtn.innerText = 'Начать заново'
	submitBtn.onclick = () => history.go()
}