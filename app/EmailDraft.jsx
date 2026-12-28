'use client'

export default function EmailDraft({ children, className }) {
  function compose(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const body = form.get('message') + '\n\n' + form.get('name') + '\n' + form.get('email')
    const subject = form.get('subject') || 'Portfolio enquiry'
    location.href =
      'mailto:pavandeepkumarmlk@gmail.com?subject=' +
      encodeURIComponent(subject) +
      '&body=' +
      encodeURIComponent(body)
  }
  return (
    <form className={className} onSubmit={compose}>
      {children}
    </form>
  )
}
