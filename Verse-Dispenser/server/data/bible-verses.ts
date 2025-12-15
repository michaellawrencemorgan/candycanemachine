import type { BibleVerse } from "@shared/schema";
import { verseCategoryMap } from "./verse-categories";

export const bibleVerses: BibleVerse[] = [
  // Genesis
  { id: 1, book: "Genesis", chapter: 1, verse: 1, text: "In the beginning God created the heavens and the earth.", reference: "Genesis 1:1" },
  { id: 2, book: "Genesis", chapter: 1, verse: 27, text: "So God created man in His own image; in the image of God He created him; male and female He created them.", reference: "Genesis 1:27" },
  { id: 3, book: "Genesis", chapter: 12, verse: 2, text: "I will make you a great nation; I will bless you and make your name great; and you shall be a blessing.", reference: "Genesis 12:2" },
  { id: 4, book: "Genesis", chapter: 28, verse: 15, text: "Behold, I am with you and will keep you wherever you go, and will bring you back to this land; for I will not leave you until I have done what I have spoken to you.", reference: "Genesis 28:15" },
  
  // Exodus
  { id: 5, book: "Exodus", chapter: 14, verse: 14, text: "The LORD will fight for you, and you shall hold your peace.", reference: "Exodus 14:14" },
  { id: 6, book: "Exodus", chapter: 15, verse: 2, text: "The LORD is my strength and song, and He has become my salvation; He is my God, and I will praise Him.", reference: "Exodus 15:2" },
  { id: 7, book: "Exodus", chapter: 33, verse: 14, text: "My Presence will go with you, and I will give you rest.", reference: "Exodus 33:14" },
  
  // Leviticus
  { id: 8, book: "Leviticus", chapter: 26, verse: 12, text: "I will walk among you and be your God, and you shall be My people.", reference: "Leviticus 26:12" },
  
  // Numbers
  { id: 9, book: "Numbers", chapter: 6, verse: 24, text: "The LORD bless you and keep you.", reference: "Numbers 6:24" },
  { id: 10, book: "Numbers", chapter: 6, verse: 25, text: "The LORD make His face shine upon you, and be gracious to you.", reference: "Numbers 6:25" },
  { id: 11, book: "Numbers", chapter: 6, verse: 26, text: "The LORD lift up His countenance upon you, and give you peace.", reference: "Numbers 6:26" },
  
  // Deuteronomy
  { id: 12, book: "Deuteronomy", chapter: 31, verse: 6, text: "Be strong and of good courage, do not fear nor be afraid of them; for the LORD your God, He is the One who goes with you. He will not leave you nor forsake you.", reference: "Deuteronomy 31:6" },
  { id: 13, book: "Deuteronomy", chapter: 31, verse: 8, text: "And the LORD, He is the One who goes before you. He will be with you, He will not leave you nor forsake you; do not fear nor be dismayed.", reference: "Deuteronomy 31:8" },
  
  // Joshua
  { id: 14, book: "Joshua", chapter: 1, verse: 9, text: "Have I not commanded you? Be strong and of good courage; do not be afraid, nor be dismayed, for the LORD your God is with you wherever you go.", reference: "Joshua 1:9" },
  { id: 15, book: "Joshua", chapter: 24, verse: 15, text: "But as for me and my house, we will serve the LORD.", reference: "Joshua 24:15" },
  
  // Ruth
  { id: 16, book: "Ruth", chapter: 1, verse: 16, text: "For wherever you go, I will go; and wherever you lodge, I will lodge; your people shall be my people, and your God, my God.", reference: "Ruth 1:16" },
  
  // 1 Samuel
  { id: 17, book: "1 Samuel", chapter: 16, verse: 7, text: "For the LORD does not see as man sees; for man looks at the outward appearance, but the LORD looks at the heart.", reference: "1 Samuel 16:7" },
  
  // 2 Samuel
  { id: 18, book: "2 Samuel", chapter: 22, verse: 2, text: "The LORD is my rock and my fortress and my deliverer.", reference: "2 Samuel 22:2" },
  { id: 19, book: "2 Samuel", chapter: 22, verse: 31, text: "As for God, His way is perfect; the word of the LORD is proven; He is a shield to all who trust in Him.", reference: "2 Samuel 22:31" },
  
  // 1 Kings
  { id: 20, book: "1 Kings", chapter: 8, verse: 56, text: "Blessed be the LORD, who has given rest to His people Israel, according to all that He promised. There has not failed one word of all His good promise.", reference: "1 Kings 8:56" },
  
  // 2 Kings
  { id: 21, book: "2 Kings", chapter: 6, verse: 16, text: "Do not fear, for those who are with us are more than those who are with them.", reference: "2 Kings 6:16" },
  
  // 1 Chronicles
  { id: 22, book: "1 Chronicles", chapter: 16, verse: 11, text: "Seek the LORD and His strength; seek His face evermore!", reference: "1 Chronicles 16:11" },
  { id: 23, book: "1 Chronicles", chapter: 29, verse: 11, text: "Yours, O LORD, is the greatness, the power and the glory, the victory and the majesty; for all that is in heaven and in earth is Yours.", reference: "1 Chronicles 29:11" },
  
  // 2 Chronicles
  { id: 24, book: "2 Chronicles", chapter: 7, verse: 14, text: "If My people who are called by My name will humble themselves, and pray and seek My face, and turn from their wicked ways, then I will hear from heaven, and will forgive their sin and heal their land.", reference: "2 Chronicles 7:14" },
  { id: 25, book: "2 Chronicles", chapter: 20, verse: 15, text: "Do not be afraid nor dismayed because of this great multitude, for the battle is not yours, but God's.", reference: "2 Chronicles 20:15" },
  
  // Ezra
  { id: 26, book: "Ezra", chapter: 8, verse: 22, text: "The hand of our God is upon all those for good who seek Him.", reference: "Ezra 8:22" },
  
  // Nehemiah
  { id: 27, book: "Nehemiah", chapter: 8, verse: 10, text: "Do not sorrow, for the joy of the LORD is your strength.", reference: "Nehemiah 8:10" },
  
  // Job
  { id: 28, book: "Job", chapter: 19, verse: 25, text: "For I know that my Redeemer lives, and He shall stand at last on the earth.", reference: "Job 19:25" },
  { id: 29, book: "Job", chapter: 42, verse: 2, text: "I know that You can do everything, and that no purpose of Yours can be withheld from You.", reference: "Job 42:2" },
  
  // Psalms
  { id: 30, book: "Psalms", chapter: 1, verse: 1, text: "Blessed is the man who walks not in the counsel of the ungodly, nor stands in the path of sinners, nor sits in the seat of the scornful.", reference: "Psalm 1:1" },
  { id: 31, book: "Psalms", chapter: 23, verse: 1, text: "The LORD is my shepherd; I shall not want.", reference: "Psalm 23:1" },
  { id: 32, book: "Psalms", chapter: 23, verse: 4, text: "Yea, though I walk through the valley of the shadow of death, I will fear no evil; for You are with me; Your rod and Your staff, they comfort me.", reference: "Psalm 23:4" },
  { id: 33, book: "Psalms", chapter: 27, verse: 1, text: "The LORD is my light and my salvation; whom shall I fear? The LORD is the strength of my life; of whom shall I be afraid?", reference: "Psalm 27:1" },
  { id: 34, book: "Psalms", chapter: 34, verse: 8, text: "Oh, taste and see that the LORD is good; blessed is the man who trusts in Him!", reference: "Psalm 34:8" },
  { id: 35, book: "Psalms", chapter: 37, verse: 4, text: "Delight yourself also in the LORD, and He shall give you the desires of your heart.", reference: "Psalm 37:4" },
  { id: 36, book: "Psalms", chapter: 46, verse: 1, text: "God is our refuge and strength, a very present help in trouble.", reference: "Psalm 46:1" },
  { id: 37, book: "Psalms", chapter: 46, verse: 10, text: "Be still, and know that I am God; I will be exalted among the nations, I will be exalted in the earth!", reference: "Psalm 46:10" },
  { id: 38, book: "Psalms", chapter: 51, verse: 10, text: "Create in me a clean heart, O God, and renew a steadfast spirit within me.", reference: "Psalm 51:10" },
  { id: 39, book: "Psalms", chapter: 56, verse: 3, text: "Whenever I am afraid, I will trust in You.", reference: "Psalm 56:3" },
  { id: 40, book: "Psalms", chapter: 91, verse: 1, text: "He who dwells in the secret place of the Most High shall abide under the shadow of the Almighty.", reference: "Psalm 91:1" },
  { id: 41, book: "Psalms", chapter: 100, verse: 5, text: "For the LORD is good; His mercy is everlasting, and His truth endures to all generations.", reference: "Psalm 100:5" },
  { id: 42, book: "Psalms", chapter: 118, verse: 24, text: "This is the day the LORD has made; we will rejoice and be glad in it.", reference: "Psalm 118:24" },
  { id: 43, book: "Psalms", chapter: 119, verse: 105, text: "Your word is a lamp to my feet and a light to my path.", reference: "Psalm 119:105" },
  { id: 44, book: "Psalms", chapter: 121, verse: 1, text: "I will lift up my eyes to the hills—from whence comes my help?", reference: "Psalm 121:1" },
  { id: 45, book: "Psalms", chapter: 139, verse: 14, text: "I will praise You, for I am fearfully and wonderfully made; marvelous are Your works, and that my soul knows very well.", reference: "Psalm 139:14" },
  { id: 46, book: "Psalms", chapter: 145, verse: 18, text: "The LORD is near to all who call upon Him, to all who call upon Him in truth.", reference: "Psalm 145:18" },
  { id: 47, book: "Psalms", chapter: 150, verse: 6, text: "Let everything that has breath praise the LORD. Praise the LORD!", reference: "Psalm 150:6" },
  
  // Proverbs
  { id: 48, book: "Proverbs", chapter: 3, verse: 5, text: "Trust in the LORD with all your heart, and lean not on your own understanding.", reference: "Proverbs 3:5" },
  { id: 49, book: "Proverbs", chapter: 3, verse: 6, text: "In all your ways acknowledge Him, and He shall direct your paths.", reference: "Proverbs 3:6" },
  { id: 50, book: "Proverbs", chapter: 16, verse: 3, text: "Commit your works to the LORD, and your thoughts will be established.", reference: "Proverbs 16:3" },
  { id: 51, book: "Proverbs", chapter: 18, verse: 10, text: "The name of the LORD is a strong tower; the righteous run to it and are safe.", reference: "Proverbs 18:10" },
  { id: 52, book: "Proverbs", chapter: 22, verse: 6, text: "Train up a child in the way he should go, and when he is old he will not depart from it.", reference: "Proverbs 22:6" },
  
  // Ecclesiastes
  { id: 53, book: "Ecclesiastes", chapter: 3, verse: 1, text: "To everything there is a season, a time for every purpose under heaven.", reference: "Ecclesiastes 3:1" },
  { id: 54, book: "Ecclesiastes", chapter: 3, verse: 11, text: "He has made everything beautiful in its time. Also He has put eternity in their hearts.", reference: "Ecclesiastes 3:11" },
  { id: 55, book: "Ecclesiastes", chapter: 12, verse: 13, text: "Fear God and keep His commandments, for this is man's all.", reference: "Ecclesiastes 12:13" },
  
  // Song of Solomon
  { id: 56, book: "Song of Solomon", chapter: 2, verse: 4, text: "He brought me to the banqueting house, and his banner over me was love.", reference: "Song of Solomon 2:4" },
  
  // Isaiah
  { id: 57, book: "Isaiah", chapter: 9, verse: 6, text: "For unto us a Child is born, unto us a Son is given; and the government will be upon His shoulder. And His name will be called Wonderful, Counselor, Mighty God, Everlasting Father, Prince of Peace.", reference: "Isaiah 9:6" },
  { id: 58, book: "Isaiah", chapter: 26, verse: 3, text: "You will keep him in perfect peace, whose mind is stayed on You, because he trusts in You.", reference: "Isaiah 26:3" },
  { id: 59, book: "Isaiah", chapter: 40, verse: 31, text: "But those who wait on the LORD shall renew their strength; they shall mount up with wings like eagles, they shall run and not be weary, they shall walk and not faint.", reference: "Isaiah 40:31" },
  { id: 60, book: "Isaiah", chapter: 41, verse: 10, text: "Fear not, for I am with you; be not dismayed, for I am your God. I will strengthen you, yes, I will help you, I will uphold you with My righteous right hand.", reference: "Isaiah 41:10" },
  { id: 61, book: "Isaiah", chapter: 43, verse: 2, text: "When you pass through the waters, I will be with you; and through the rivers, they shall not overflow you.", reference: "Isaiah 43:2" },
  { id: 62, book: "Isaiah", chapter: 53, verse: 5, text: "But He was wounded for our transgressions, He was bruised for our iniquities; the chastisement for our peace was upon Him, and by His stripes we are healed.", reference: "Isaiah 53:5" },
  { id: 63, book: "Isaiah", chapter: 55, verse: 11, text: "So shall My word be that goes forth from My mouth; it shall not return to Me void, but it shall accomplish what I please.", reference: "Isaiah 55:11" },
  
  // Jeremiah
  { id: 64, book: "Jeremiah", chapter: 29, verse: 11, text: "For I know the thoughts that I think toward you, says the LORD, thoughts of peace and not of evil, to give you a future and a hope.", reference: "Jeremiah 29:11" },
  { id: 65, book: "Jeremiah", chapter: 31, verse: 3, text: "Yes, I have loved you with an everlasting love; therefore with lovingkindness I have drawn you.", reference: "Jeremiah 31:3" },
  { id: 66, book: "Jeremiah", chapter: 33, verse: 3, text: "Call to Me, and I will answer you, and show you great and mighty things, which you do not know.", reference: "Jeremiah 33:3" },
  
  // Lamentations
  { id: 67, book: "Lamentations", chapter: 3, verse: 22, text: "Through the LORD's mercies we are not consumed, because His compassions fail not.", reference: "Lamentations 3:22" },
  { id: 68, book: "Lamentations", chapter: 3, verse: 23, text: "They are new every morning; great is Your faithfulness.", reference: "Lamentations 3:23" },
  
  // Ezekiel
  { id: 69, book: "Ezekiel", chapter: 36, verse: 26, text: "I will give you a new heart and put a new spirit within you; I will take the heart of stone out of your flesh and give you a heart of flesh.", reference: "Ezekiel 36:26" },
  
  // Daniel
  { id: 70, book: "Daniel", chapter: 2, verse: 20, text: "Blessed be the name of God forever and ever, for wisdom and might are His.", reference: "Daniel 2:20" },
  { id: 71, book: "Daniel", chapter: 3, verse: 17, text: "Our God whom we serve is able to deliver us from the burning fiery furnace, and He will deliver us from your hand, O king.", reference: "Daniel 3:17" },
  
  // Hosea
  { id: 72, book: "Hosea", chapter: 6, verse: 3, text: "Let us know, let us pursue the knowledge of the LORD. His going forth is established as the morning; He will come to us like the rain.", reference: "Hosea 6:3" },
  
  // Joel
  { id: 73, book: "Joel", chapter: 2, verse: 28, text: "And it shall come to pass afterward that I will pour out My Spirit on all flesh; your sons and your daughters shall prophesy.", reference: "Joel 2:28" },
  
  // Amos
  { id: 74, book: "Amos", chapter: 5, verse: 24, text: "But let justice run down like water, and righteousness like a mighty stream.", reference: "Amos 5:24" },
  
  // Micah
  { id: 75, book: "Micah", chapter: 6, verse: 8, text: "He has shown you, O man, what is good; and what does the LORD require of you but to do justly, to love mercy, and to walk humbly with your God?", reference: "Micah 6:8" },
  { id: 76, book: "Micah", chapter: 7, verse: 7, text: "Therefore I will look to the LORD; I will wait for the God of my salvation; my God will hear me.", reference: "Micah 7:7" },
  
  // Nahum
  { id: 77, book: "Nahum", chapter: 1, verse: 7, text: "The LORD is good, a stronghold in the day of trouble; and He knows those who trust in Him.", reference: "Nahum 1:7" },
  
  // Habakkuk
  { id: 78, book: "Habakkuk", chapter: 2, verse: 4, text: "Behold the proud, his soul is not upright in him; but the just shall live by his faith.", reference: "Habakkuk 2:4" },
  { id: 79, book: "Habakkuk", chapter: 3, verse: 18, text: "Yet I will rejoice in the LORD, I will joy in the God of my salvation.", reference: "Habakkuk 3:18" },
  
  // Zephaniah
  { id: 80, book: "Zephaniah", chapter: 3, verse: 17, text: "The LORD your God in your midst, the Mighty One, will save; He will rejoice over you with gladness, He will quiet you with His love, He will rejoice over you with singing.", reference: "Zephaniah 3:17" },
  
  // Haggai
  { id: 81, book: "Haggai", chapter: 2, verse: 9, text: "The glory of this latter temple shall be greater than the former, says the LORD of hosts. And in this place I will give peace.", reference: "Haggai 2:9" },
  
  // Zechariah
  { id: 82, book: "Zechariah", chapter: 4, verse: 6, text: "Not by might nor by power, but by My Spirit, says the LORD of hosts.", reference: "Zechariah 4:6" },
  
  // Malachi
  { id: 83, book: "Malachi", chapter: 3, verse: 10, text: "Bring all the tithes into the storehouse, that there may be food in My house, and try Me now in this, says the LORD of hosts, if I will not open for you the windows of heaven and pour out for you such blessing that there will not be room enough to receive it.", reference: "Malachi 3:10" },
  
  // Matthew
  { id: 84, book: "Matthew", chapter: 5, verse: 14, text: "You are the light of the world. A city that is set on a hill cannot be hidden.", reference: "Matthew 5:14" },
  { id: 85, book: "Matthew", chapter: 6, verse: 33, text: "But seek first the kingdom of God and His righteousness, and all these things shall be added to you.", reference: "Matthew 6:33" },
  { id: 86, book: "Matthew", chapter: 7, verse: 7, text: "Ask, and it will be given to you; seek, and you will find; knock, and it will be opened to you.", reference: "Matthew 7:7" },
  { id: 87, book: "Matthew", chapter: 11, verse: 28, text: "Come to Me, all you who labor and are heavy laden, and I will give you rest.", reference: "Matthew 11:28" },
  { id: 88, book: "Matthew", chapter: 19, verse: 26, text: "With men this is impossible, but with God all things are possible.", reference: "Matthew 19:26" },
  { id: 89, book: "Matthew", chapter: 28, verse: 20, text: "And lo, I am with you always, even to the end of the age.", reference: "Matthew 28:20" },
  
  // Mark
  { id: 90, book: "Mark", chapter: 9, verse: 23, text: "If you can believe, all things are possible to him who believes.", reference: "Mark 9:23" },
  { id: 91, book: "Mark", chapter: 10, verse: 27, text: "With men it is impossible, but not with God; for with God all things are possible.", reference: "Mark 10:27" },
  { id: 92, book: "Mark", chapter: 11, verse: 24, text: "Therefore I say to you, whatever things you ask when you pray, believe that you receive them, and you will have them.", reference: "Mark 11:24" },
  
  // Luke
  { id: 93, book: "Luke", chapter: 1, verse: 37, text: "For with God nothing will be impossible.", reference: "Luke 1:37" },
  { id: 94, book: "Luke", chapter: 2, verse: 10, text: "Do not be afraid, for behold, I bring you good tidings of great joy which will be to all people.", reference: "Luke 2:10" },
  { id: 95, book: "Luke", chapter: 2, verse: 11, text: "For there is born to you this day in the city of David a Savior, who is Christ the Lord.", reference: "Luke 2:11" },
  { id: 96, book: "Luke", chapter: 6, verse: 38, text: "Give, and it will be given to you: good measure, pressed down, shaken together, and running over will be put into your bosom.", reference: "Luke 6:38" },
  { id: 97, book: "Luke", chapter: 11, verse: 9, text: "So I say to you, ask, and it will be given to you; seek, and you will find; knock, and it will be opened to you.", reference: "Luke 11:9" },
  
  // John
  { id: 98, book: "John", chapter: 1, verse: 1, text: "In the beginning was the Word, and the Word was with God, and the Word was God.", reference: "John 1:1" },
  { id: 99, book: "John", chapter: 3, verse: 16, text: "For God so loved the world that He gave His only begotten Son, that whoever believes in Him should not perish but have everlasting life.", reference: "John 3:16" },
  { id: 100, book: "John", chapter: 8, verse: 12, text: "I am the light of the world. He who follows Me shall not walk in darkness, but have the light of life.", reference: "John 8:12" },
  { id: 101, book: "John", chapter: 10, verse: 10, text: "I have come that they may have life, and that they may have it more abundantly.", reference: "John 10:10" },
  { id: 102, book: "John", chapter: 11, verse: 25, text: "I am the resurrection and the life. He who believes in Me, though he may die, he shall live.", reference: "John 11:25" },
  { id: 103, book: "John", chapter: 14, verse: 6, text: "I am the way, the truth, and the life. No one comes to the Father except through Me.", reference: "John 14:6" },
  { id: 104, book: "John", chapter: 14, verse: 27, text: "Peace I leave with you, My peace I give to you; not as the world gives do I give to you. Let not your heart be troubled, neither let it be afraid.", reference: "John 14:27" },
  { id: 105, book: "John", chapter: 15, verse: 5, text: "I am the vine, you are the branches. He who abides in Me, and I in him, bears much fruit; for without Me you can do nothing.", reference: "John 15:5" },
  { id: 106, book: "John", chapter: 16, verse: 33, text: "These things I have spoken to you, that in Me you may have peace. In the world you will have tribulation; but be of good cheer, I have overcome the world.", reference: "John 16:33" },
  
  // Acts
  { id: 107, book: "Acts", chapter: 1, verse: 8, text: "But you shall receive power when the Holy Spirit has come upon you; and you shall be witnesses to Me.", reference: "Acts 1:8" },
  { id: 108, book: "Acts", chapter: 2, verse: 38, text: "Repent, and let every one of you be baptized in the name of Jesus Christ for the remission of sins; and you shall receive the gift of the Holy Spirit.", reference: "Acts 2:38" },
  { id: 109, book: "Acts", chapter: 4, verse: 12, text: "Nor is there salvation in any other, for there is no other name under heaven given among men by which we must be saved.", reference: "Acts 4:12" },
  
  // Romans
  { id: 110, book: "Romans", chapter: 5, verse: 8, text: "But God demonstrates His own love toward us, in that while we were still sinners, Christ died for us.", reference: "Romans 5:8" },
  { id: 111, book: "Romans", chapter: 6, verse: 23, text: "For the wages of sin is death, but the gift of God is eternal life in Christ Jesus our Lord.", reference: "Romans 6:23" },
  { id: 112, book: "Romans", chapter: 8, verse: 1, text: "There is therefore now no condemnation to those who are in Christ Jesus.", reference: "Romans 8:1" },
  { id: 113, book: "Romans", chapter: 8, verse: 28, text: "And we know that all things work together for good to those who love God, to those who are the called according to His purpose.", reference: "Romans 8:28" },
  { id: 114, book: "Romans", chapter: 8, verse: 31, text: "What then shall we say to these things? If God is for us, who can be against us?", reference: "Romans 8:31" },
  { id: 115, book: "Romans", chapter: 8, verse: 38, text: "For I am persuaded that neither death nor life, nor angels nor principalities nor powers, nor things present nor things to come.", reference: "Romans 8:38" },
  { id: 116, book: "Romans", chapter: 10, verse: 9, text: "If you confess with your mouth the Lord Jesus and believe in your heart that God has raised Him from the dead, you will be saved.", reference: "Romans 10:9" },
  { id: 117, book: "Romans", chapter: 12, verse: 2, text: "And do not be conformed to this world, but be transformed by the renewing of your mind.", reference: "Romans 12:2" },
  { id: 118, book: "Romans", chapter: 15, verse: 13, text: "Now may the God of hope fill you with all joy and peace in believing, that you may abound in hope by the power of the Holy Spirit.", reference: "Romans 15:13" },
  
  // 1 Corinthians
  { id: 119, book: "1 Corinthians", chapter: 10, verse: 13, text: "No temptation has overtaken you except such as is common to man; but God is faithful, who will not allow you to be tempted beyond what you are able.", reference: "1 Corinthians 10:13" },
  { id: 120, book: "1 Corinthians", chapter: 13, verse: 4, text: "Love suffers long and is kind; love does not envy; love does not parade itself, is not puffed up.", reference: "1 Corinthians 13:4" },
  { id: 121, book: "1 Corinthians", chapter: 13, verse: 13, text: "And now abide faith, hope, love, these three; but the greatest of these is love.", reference: "1 Corinthians 13:13" },
  { id: 122, book: "1 Corinthians", chapter: 15, verse: 57, text: "But thanks be to God, who gives us the victory through our Lord Jesus Christ.", reference: "1 Corinthians 15:57" },
  
  // 2 Corinthians
  { id: 123, book: "2 Corinthians", chapter: 4, verse: 18, text: "While we do not look at the things which are seen, but at the things which are not seen. For the things which are seen are temporary, but the things which are not seen are eternal.", reference: "2 Corinthians 4:18" },
  { id: 124, book: "2 Corinthians", chapter: 5, verse: 7, text: "For we walk by faith, not by sight.", reference: "2 Corinthians 5:7" },
  { id: 125, book: "2 Corinthians", chapter: 5, verse: 17, text: "Therefore, if anyone is in Christ, he is a new creation; old things have passed away; behold, all things have become new.", reference: "2 Corinthians 5:17" },
  { id: 126, book: "2 Corinthians", chapter: 9, verse: 8, text: "And God is able to make all grace abound toward you, that you, always having all sufficiency in all things, may have an abundance for every good work.", reference: "2 Corinthians 9:8" },
  { id: 127, book: "2 Corinthians", chapter: 12, verse: 9, text: "My grace is sufficient for you, for My strength is made perfect in weakness.", reference: "2 Corinthians 12:9" },
  
  // Galatians
  { id: 128, book: "Galatians", chapter: 2, verse: 20, text: "I have been crucified with Christ; it is no longer I who live, but Christ lives in me.", reference: "Galatians 2:20" },
  { id: 129, book: "Galatians", chapter: 5, verse: 22, text: "But the fruit of the Spirit is love, joy, peace, longsuffering, kindness, goodness, faithfulness.", reference: "Galatians 5:22" },
  { id: 130, book: "Galatians", chapter: 6, verse: 9, text: "And let us not grow weary while doing good, for in due season we shall reap if we do not lose heart.", reference: "Galatians 6:9" },
  
  // Ephesians
  { id: 131, book: "Ephesians", chapter: 2, verse: 8, text: "For by grace you have been saved through faith, and that not of yourselves; it is the gift of God.", reference: "Ephesians 2:8" },
  { id: 132, book: "Ephesians", chapter: 2, verse: 10, text: "For we are His workmanship, created in Christ Jesus for good works, which God prepared beforehand that we should walk in them.", reference: "Ephesians 2:10" },
  { id: 133, book: "Ephesians", chapter: 3, verse: 20, text: "Now to Him who is able to do exceedingly abundantly above all that we ask or think, according to the power that works in us.", reference: "Ephesians 3:20" },
  { id: 134, book: "Ephesians", chapter: 4, verse: 32, text: "And be kind to one another, tenderhearted, forgiving one another, even as God in Christ forgave you.", reference: "Ephesians 4:32" },
  { id: 135, book: "Ephesians", chapter: 6, verse: 10, text: "Finally, my brethren, be strong in the Lord and in the power of His might.", reference: "Ephesians 6:10" },
  
  // Philippians
  { id: 136, book: "Philippians", chapter: 1, verse: 6, text: "Being confident of this very thing, that He who has begun a good work in you will complete it until the day of Jesus Christ.", reference: "Philippians 1:6" },
  { id: 137, book: "Philippians", chapter: 2, verse: 13, text: "For it is God who works in you both to will and to do for His good pleasure.", reference: "Philippians 2:13" },
  { id: 138, book: "Philippians", chapter: 4, verse: 6, text: "Be anxious for nothing, but in everything by prayer and supplication, with thanksgiving, let your requests be made known to God.", reference: "Philippians 4:6" },
  { id: 139, book: "Philippians", chapter: 4, verse: 7, text: "And the peace of God, which surpasses all understanding, will guard your hearts and minds through Christ Jesus.", reference: "Philippians 4:7" },
  { id: 140, book: "Philippians", chapter: 4, verse: 13, text: "I can do all things through Christ who strengthens me.", reference: "Philippians 4:13" },
  { id: 141, book: "Philippians", chapter: 4, verse: 19, text: "And my God shall supply all your need according to His riches in glory by Christ Jesus.", reference: "Philippians 4:19" },
  
  // Colossians
  { id: 142, book: "Colossians", chapter: 3, verse: 2, text: "Set your mind on things above, not on things on the earth.", reference: "Colossians 3:2" },
  { id: 143, book: "Colossians", chapter: 3, verse: 15, text: "And let the peace of God rule in your hearts, to which also you were called in one body; and be thankful.", reference: "Colossians 3:15" },
  { id: 144, book: "Colossians", chapter: 3, verse: 23, text: "And whatever you do, do it heartily, as to the Lord and not to men.", reference: "Colossians 3:23" },
  
  // 1 Thessalonians
  { id: 145, book: "1 Thessalonians", chapter: 5, verse: 16, text: "Rejoice always.", reference: "1 Thessalonians 5:16" },
  { id: 146, book: "1 Thessalonians", chapter: 5, verse: 17, text: "Pray without ceasing.", reference: "1 Thessalonians 5:17" },
  { id: 147, book: "1 Thessalonians", chapter: 5, verse: 18, text: "In everything give thanks; for this is the will of God in Christ Jesus for you.", reference: "1 Thessalonians 5:18" },
  
  // 2 Thessalonians
  { id: 148, book: "2 Thessalonians", chapter: 3, verse: 3, text: "But the Lord is faithful, who will establish you and guard you from the evil one.", reference: "2 Thessalonians 3:3" },
  
  // 1 Timothy
  { id: 149, book: "1 Timothy", chapter: 4, verse: 12, text: "Let no one despise your youth, but be an example to the believers in word, in conduct, in love, in spirit, in faith, in purity.", reference: "1 Timothy 4:12" },
  { id: 150, book: "1 Timothy", chapter: 6, verse: 12, text: "Fight the good fight of faith, lay hold on eternal life, to which you were also called.", reference: "1 Timothy 6:12" },
  
  // 2 Timothy
  { id: 151, book: "2 Timothy", chapter: 1, verse: 7, text: "For God has not given us a spirit of fear, but of power and of love and of a sound mind.", reference: "2 Timothy 1:7" },
  { id: 152, book: "2 Timothy", chapter: 2, verse: 15, text: "Be diligent to present yourself approved to God, a worker who does not need to be ashamed, rightly dividing the word of truth.", reference: "2 Timothy 2:15" },
  { id: 153, book: "2 Timothy", chapter: 3, verse: 16, text: "All Scripture is given by inspiration of God, and is profitable for doctrine, for reproof, for correction, for instruction in righteousness.", reference: "2 Timothy 3:16" },
  { id: 154, book: "2 Timothy", chapter: 4, verse: 7, text: "I have fought the good fight, I have finished the race, I have kept the faith.", reference: "2 Timothy 4:7" },
  
  // Titus
  { id: 155, book: "Titus", chapter: 3, verse: 5, text: "Not by works of righteousness which we have done, but according to His mercy He saved us.", reference: "Titus 3:5" },
  
  // Hebrews
  { id: 156, book: "Hebrews", chapter: 4, verse: 12, text: "For the word of God is living and powerful, and sharper than any two-edged sword.", reference: "Hebrews 4:12" },
  { id: 157, book: "Hebrews", chapter: 4, verse: 16, text: "Let us therefore come boldly to the throne of grace, that we may obtain mercy and find grace to help in time of need.", reference: "Hebrews 4:16" },
  { id: 158, book: "Hebrews", chapter: 11, verse: 1, text: "Now faith is the substance of things hoped for, the evidence of things not seen.", reference: "Hebrews 11:1" },
  { id: 159, book: "Hebrews", chapter: 11, verse: 6, text: "But without faith it is impossible to please Him, for he who comes to God must believe that He is, and that He is a rewarder of those who diligently seek Him.", reference: "Hebrews 11:6" },
  { id: 160, book: "Hebrews", chapter: 12, verse: 2, text: "Looking unto Jesus, the author and finisher of our faith, who for the joy that was set before Him endured the cross.", reference: "Hebrews 12:2" },
  { id: 161, book: "Hebrews", chapter: 13, verse: 5, text: "I will never leave you nor forsake you.", reference: "Hebrews 13:5" },
  { id: 162, book: "Hebrews", chapter: 13, verse: 8, text: "Jesus Christ is the same yesterday, today, and forever.", reference: "Hebrews 13:8" },
  
  // James
  { id: 163, book: "James", chapter: 1, verse: 2, text: "My brethren, count it all joy when you fall into various trials.", reference: "James 1:2" },
  { id: 164, book: "James", chapter: 1, verse: 5, text: "If any of you lacks wisdom, let him ask of God, who gives to all liberally and without reproach, and it will be given to him.", reference: "James 1:5" },
  { id: 165, book: "James", chapter: 1, verse: 17, text: "Every good gift and every perfect gift is from above, and comes down from the Father of lights.", reference: "James 1:17" },
  { id: 166, book: "James", chapter: 4, verse: 7, text: "Therefore submit to God. Resist the devil and he will flee from you.", reference: "James 4:7" },
  { id: 167, book: "James", chapter: 4, verse: 8, text: "Draw near to God and He will draw near to you.", reference: "James 4:8" },
  
  // 1 Peter
  { id: 168, book: "1 Peter", chapter: 2, verse: 9, text: "But you are a chosen generation, a royal priesthood, a holy nation, His own special people.", reference: "1 Peter 2:9" },
  { id: 169, book: "1 Peter", chapter: 5, verse: 7, text: "Casting all your care upon Him, for He cares for you.", reference: "1 Peter 5:7" },
  { id: 170, book: "1 Peter", chapter: 5, verse: 10, text: "But may the God of all grace, who called us to His eternal glory by Christ Jesus, after you have suffered a while, perfect, establish, strengthen, and settle you.", reference: "1 Peter 5:10" },
  
  // 2 Peter
  { id: 171, book: "2 Peter", chapter: 1, verse: 3, text: "As His divine power has given to us all things that pertain to life and godliness, through the knowledge of Him who called us by glory and virtue.", reference: "2 Peter 1:3" },
  { id: 172, book: "2 Peter", chapter: 3, verse: 9, text: "The Lord is not slack concerning His promise, as some count slackness, but is longsuffering toward us, not willing that any should perish but that all should come to repentance.", reference: "2 Peter 3:9" },
  
  // 1 John
  { id: 173, book: "1 John", chapter: 1, verse: 9, text: "If we confess our sins, He is faithful and just to forgive us our sins and to cleanse us from all unrighteousness.", reference: "1 John 1:9" },
  { id: 174, book: "1 John", chapter: 3, verse: 1, text: "Behold what manner of love the Father has bestowed on us, that we should be called children of God!", reference: "1 John 3:1" },
  { id: 175, book: "1 John", chapter: 4, verse: 4, text: "You are of God, little children, and have overcome them, because He who is in you is greater than he who is in the world.", reference: "1 John 4:4" },
  { id: 176, book: "1 John", chapter: 4, verse: 8, text: "He who does not love does not know God, for God is love.", reference: "1 John 4:8" },
  { id: 177, book: "1 John", chapter: 4, verse: 18, text: "There is no fear in love; but perfect love casts out fear.", reference: "1 John 4:18" },
  { id: 178, book: "1 John", chapter: 5, verse: 4, text: "For whatever is born of God overcomes the world. And this is the victory that has overcome the world—our faith.", reference: "1 John 5:4" },
  
  // 2 John
  { id: 179, book: "2 John", chapter: 1, verse: 6, text: "This is love, that we walk according to His commandments.", reference: "2 John 1:6" },
  
  // 3 John
  { id: 180, book: "3 John", chapter: 1, verse: 2, text: "Beloved, I pray that you may prosper in all things and be in health, just as your soul prospers.", reference: "3 John 1:2" },
  
  // Jude
  { id: 181, book: "Jude", chapter: 1, verse: 24, text: "Now to Him who is able to keep you from stumbling, and to present you faultless before the presence of His glory with exceeding joy.", reference: "Jude 1:24" },
  
  // Revelation
  { id: 182, book: "Revelation", chapter: 1, verse: 8, text: "I am the Alpha and the Omega, the Beginning and the End, says the Lord, who is and who was and who is to come, the Almighty.", reference: "Revelation 1:8" },
  { id: 183, book: "Revelation", chapter: 3, verse: 20, text: "Behold, I stand at the door and knock. If anyone hears My voice and opens the door, I will come in to him and dine with him, and he with Me.", reference: "Revelation 3:20" },
  { id: 184, book: "Revelation", chapter: 21, verse: 4, text: "And God will wipe away every tear from their eyes; there shall be no more death, nor sorrow, nor crying. There shall be no more pain, for the former things have passed away.", reference: "Revelation 21:4" },
  { id: 185, book: "Revelation", chapter: 21, verse: 5, text: "Behold, I make all things new.", reference: "Revelation 21:5" },
  { id: 186, book: "Revelation", chapter: 22, verse: 13, text: "I am the Alpha and the Omega, the Beginning and the End, the First and the Last.", reference: "Revelation 22:13" },
  { id: 187, book: "Revelation", chapter: 22, verse: 17, text: "And the Spirit and the bride say, 'Come!' And let him who hears say, 'Come!' And let him who thirsts come. Whoever desires, let him take the water of life freely.", reference: "Revelation 22:17" },
  { id: 188, book: "Revelation", chapter: 22, verse: 21, text: "The grace of our Lord Jesus Christ be with you all. Amen.", reference: "Revelation 22:21" },
];

export function getVersesWithCategories(): BibleVerse[] {
  return bibleVerses.map(verse => ({
    ...verse,
    categories: verseCategoryMap[verse.id] || ["faith"],
  }));
}

export function getRandomVerse(): BibleVerse {
  const verses = getVersesWithCategories();
  const randomIndex = Math.floor(Math.random() * verses.length);
  return verses[randomIndex];
}

export function getVerseById(id: number): BibleVerse | undefined {
  const verses = getVersesWithCategories();
  return verses.find(v => v.id === id);
}

export function getAllVerses(): BibleVerse[] {
  return getVersesWithCategories();
}
